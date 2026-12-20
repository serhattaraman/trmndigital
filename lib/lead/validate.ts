// Server-side schema for lead submissions (contact form, quote form, chatbot).

export const LEAD_SOURCES = ['İletişim Formu', 'Proje Başlat Formu', 'Chatbot'] as const
export type LeadSource = (typeof LEAD_SOURCES)[number]

export type Lead = {
  name: string
  phone: string
  email?: string
  service?: string
  budget?: string
  timeline?: string
  description?: string
  source: LeadSource
}

export type ValidationResult =
  | { ok: true; lead: Lead; spam: boolean }
  | { ok: false; errors: Record<string, string> }

// Field length limits (characters, after trimming).
export const LIMITS = {
  name: { min: 2, max: 80 },
  phone: { max: 25 },
  email: { max: 254 },
  service: { max: 100 },
  budget: { max: 60 },
  timeline: { max: 60 },
  description: { max: 2000 },
} as const

// Control characters (except newline/tab in the description) and bidi overrides,
// which could be used to disguise text in the Telegram notification.
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g
const EMAIL = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/
const PHONE_CHARS = /^[0-9+()\-.\s]+$/
const URL_LIKE = /(https?:\/\/|www\.)/gi // counting (global)
const HAS_URL = /(https?:\/\/|www\.)/i // testing (non-global: no lastIndex state)

function clean(value: unknown, multiline = false): string | undefined {
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'string') return '\u0000invalid' // marker: wrong type
  let s = value.replace(CONTROL, '')
  s = multiline ? s.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n') : s.replace(/\s+/g, ' ')
  s = s.trim()
  return s.length ? s : undefined
}

export function validateLead(input: unknown): ValidationResult {
  const errors: Record<string, string> = {}
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, errors: { _: 'Geçersiz istek.' } }
  }
  const raw = input as Record<string, unknown>

  const fields = {
    name: clean(raw.name),
    phone: clean(raw.phone),
    email: clean(raw.email),
    service: clean(raw.service),
    budget: clean(raw.budget),
    timeline: clean(raw.timeline),
    description: clean(raw.description, true),
    source: clean(raw.source),
  }
  for (const [k, v] of Object.entries(fields)) if (v === '\u0000invalid') errors[k] = 'Geçersiz değer.'
  if (Object.keys(errors).length) return { ok: false, errors }

  const { name, phone, email, service, budget, timeline, description, source } = fields

  if (!name || name.length < LIMITS.name.min) errors.name = 'Lütfen adınızı ve soyadınızı yazın.'
  else if (name.length > LIMITS.name.max) errors.name = `Ad soyad en fazla ${LIMITS.name.max} karakter olabilir.`

  const digits = phone ? phone.replace(/\D/g, '') : ''
  if (!phone || !PHONE_CHARS.test(phone) || phone.length > LIMITS.phone.max || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Lütfen geçerli bir telefon numarası yazın.'
  }

  if (email && (email.length > LIMITS.email.max || !EMAIL.test(email))) errors.email = 'Lütfen geçerli bir e-posta adresi yazın.'

  for (const k of ['service', 'budget', 'timeline', 'description'] as const) {
    const v = fields[k]
    if (v && v.length > LIMITS[k].max) errors[k] = `Bu alan en fazla ${LIMITS[k].max} karakter olabilir.`
  }

  if (!source || !(LEAD_SOURCES as readonly string[]).includes(source)) errors.source = 'Geçersiz form kaynağı.'

  if (Object.keys(errors).length) return { ok: false, errors }

  // Content heuristics: link-stuffed messages and links in the name field are
  // typical bot spam. They are accepted silently but never forwarded.
  const links = (description?.match(URL_LIKE) || []).length
  const spam = links > 2 || HAS_URL.test(name!) || HAS_URL.test(service || '')

  return {
    ok: true,
    spam,
    lead: { name: name!, phone: phone!, email, service, budget, timeline, description, source: source as LeadSource },
  }
}

/** Escapes text for Telegram's HTML parse mode. */
export function escapeTelegramHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
