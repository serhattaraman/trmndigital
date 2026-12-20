import { NextResponse } from 'next/server'
import { createHash } from 'node:crypto'
import { validateLead, escapeTelegramHtml, type Lead } from '@/lib/lead/validate'
import { rateLimit } from '@/lib/lead/rateLimit'
import { getClientIp } from '@/lib/lead/clientIp'

// Lead intake -> Telegram notification.
// Order of checks: origin -> content type -> size -> rate limit -> schema ->
// bot traps -> duplicate -> global Telegram cap -> send.
// Nothing user-supplied and no secret (bot token, chat id) is ever logged.

const MAX_BODY_BYTES = 8 * 1024
const MIN_FILL_MS = 2500 // faster than a human can fill the form
const PER_IP = [
  { limit: 8, windowMs: 15 * 60_000 },
  { limit: 20, windowMs: 24 * 60 * 60_000 },
]
// Caps Telegram notifications for the whole process, whatever the source IPs.
const GLOBAL_TELEGRAM = [
  { limit: 40, windowMs: 60 * 60_000 },
  { limit: 200, windowMs: 24 * 60 * 60_000 },
]
const DUPLICATE_WINDOW_MS = 10 * 60_000
const OK_MESSAGE = 'Talebiniz alındı, en kısa sürede sizinle iletişime geçeceğiz.'

const recentDigests = new Map<string, number>()

function json(status: number, body: Record<string, unknown>, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

function log(reason: string) {
  // Reason codes only: no IPs, form contents or tokens in the logs.
  console.warn(`[lead] ${reason}`)
}

function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get('origin')
  if (!origin) return false
  let originHost: string
  try { originHost = new URL(origin).host } catch { return false }
  const host = req.headers.get('x-forwarded-host') || req.headers.get('host')
  if (host && originHost === host) return true
  const allowed = (process.env.LEAD_ALLOWED_ORIGINS || 'https://trmndigital.com,https://www.trmndigital.com')
    .split(',').map(s => s.trim()).filter(Boolean)
  return allowed.includes(origin)
}

async function readBodyCapped(req: Request, max: number): Promise<string | null> {
  const declared = Number(req.headers.get('content-length') || 0)
  if (declared > max) return null
  if (!req.body) return ''
  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > max) { await reader.cancel(); return null }
    chunks.push(value)
  }
  return new TextDecoder().decode(Buffer.concat(chunks))
}

function formatMessage(lead: Lead): string {
  const v = (s?: string) => (s ? escapeTelegramHtml(s) : '<i>Belirtilmedi</i>')
  return [
    '🚀 <b>Yeni TRMN Digital Talebi</b>',
    '',
    `👤 <b>Ad Soyad:</b> ${v(lead.name)}`,
    `📞 <b>Telefon:</b> ${v(lead.phone)}`,
    `📧 <b>E-posta:</b> ${v(lead.email)}`,
    `🛠 <b>Hizmet:</b> ${v(lead.service)}`,
    `💰 <b>Bütçe:</b> ${v(lead.budget)}`,
    `⏳ <b>Zaman:</b> ${v(lead.timeline)}`,
    `📝 <b>Açıklama:</b> ${v(lead.description)}`,
    '',
    `📍 <b>Kaynak:</b> ${escapeTelegramHtml(lead.source)}`,
  ].join('\n')
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    log('rejected: origin')
    return json(403, { error: 'İstek reddedildi.' })
  }

  const contentType = req.headers.get('content-type') || ''
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return json(415, { error: 'Desteklenmeyen içerik türü.' })
  }

  const raw = await readBodyCapped(req, MAX_BODY_BYTES)
  if (raw === null) {
    log('rejected: body too large')
    return json(413, { error: 'Mesaj çok uzun.' })
  }

  const ip = getClientIp(req.headers)
  const limited = rateLimit(`ip:${ip}`, PER_IP)
  if (!limited.ok) {
    log('rejected: rate limited')
    return json(429, { error: 'Çok fazla deneme yapıldı. Lütfen biraz sonra tekrar deneyin veya WhatsApp üzerinden ulaşın.' }, { 'Retry-After': String(limited.retryAfterSec) })
  }

  let body: unknown
  try { body = JSON.parse(raw) } catch {
    return json(400, { error: 'Geçersiz istek.' })
  }

  const result = validateLead(body)
  if (!result.ok) {
    const first = Object.values(result.errors)[0]
    return json(400, { error: first || 'Lütfen form alanlarını kontrol edin.', fields: Object.keys(result.errors) })
  }

  // Bot traps. Bots get the normal success answer so they learn nothing,
  // but no notification is sent.
  const extra = body as Record<string, unknown>
  const honeypot = typeof extra.honeypot === 'string' && extra.honeypot.trim() !== ''
  const elapsed = typeof extra.elapsedMs === 'number' ? extra.elapsedMs : undefined
  const tooFast = elapsed !== undefined && elapsed < MIN_FILL_MS
  if (honeypot || tooFast || result.spam) {
    log(`dropped: ${honeypot ? 'honeypot' : tooFast ? 'too fast' : 'spam content'}`)
    return json(200, { success: true, message: OK_MESSAGE })
  }

  // Same lead submitted again (double click, retry): acknowledge, send once.
  const now = Date.now()
  for (const [k, t] of recentDigests) if (now - t > DUPLICATE_WINDOW_MS) recentDigests.delete(k)
  const lead = result.lead
  const digest = createHash('sha256').update([lead.name, lead.phone, lead.description ?? '', lead.source].join('\u0001')).digest('hex')
  if (recentDigests.has(digest)) {
    log('dropped: duplicate')
    return json(200, { success: true, message: OK_MESSAGE })
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!botToken || !chatId) {
    log('error: notification channel not configured')
    return json(503, { error: 'Form şu anda kullanılamıyor. Lütfen WhatsApp üzerinden ulaşın.' })
  }

  const globalCap = rateLimit('global:telegram', GLOBAL_TELEGRAM)
  if (!globalCap.ok) {
    log('rejected: global notification cap reached')
    return json(503, { error: 'Şu anda çok yoğunuz. Lütfen biraz sonra tekrar deneyin veya WhatsApp üzerinden ulaşın.' }, { 'Retry-After': String(globalCap.retryAfterSec) })
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatMessage(lead),
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(8000),
      cache: 'no-store',
    })
    if (!response.ok) {
      log(`error: telegram responded ${response.status}`)
      return json(502, { error: 'Talebiniz iletilemedi. Lütfen tekrar deneyin veya WhatsApp üzerinden ulaşın.' })
    }
  } catch (err) {
    // Only the error class: messages from fetch can include the request URL,
    // which contains the bot token.
    log(`error: telegram request failed (${err instanceof Error ? err.name : 'unknown'})`)
    return json(502, { error: 'Talebiniz iletilemedi. Lütfen tekrar deneyin veya WhatsApp üzerinden ulaşın.' })
  }

  recentDigests.set(digest, now)
  return json(200, { success: true, message: OK_MESSAGE })
}
