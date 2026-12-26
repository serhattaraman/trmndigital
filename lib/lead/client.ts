import type { LeadSource } from './validate'

export type LeadRequest = {
  name: string
  phone: string
  email?: string
  service?: string
  budget?: string
  timeline?: string
  description?: string
  source: LeadSource
  honeypot: string
  elapsedMs: number
}
export type LeadResponse = { ok: true } | { ok: false; error: string; fields: string[] }

const OFFLINE = 'Bağlantı kurulamadı. İnternetinizi kontrol edip tekrar deneyin veya WhatsApp’tan yazın.'

/** Sends a lead to /api/lead. Never throws. */
export async function submitLead(lead: LeadRequest): Promise<LeadResponse> {
  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
    if (response.ok) return { ok: true }
    const body = await response.json().catch(() => ({}))
    return { ok: false, error: body.error || 'Form gönderilemedi. Lütfen tekrar deneyin.', fields: body.fields ?? [] }
  } catch {
    return { ok: false, error: OFFLINE, fields: [] }
  }
}
