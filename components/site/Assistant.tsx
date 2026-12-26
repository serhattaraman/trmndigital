'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { submitLead } from '@/lib/lead/client'
import { validateLead } from '@/lib/lead/validate'
import { whatsapp } from '@/lib/site'
import styles from './Assistant.module.css'

type Key = 'project_type' | 'project_description' | 'project_goal' | 'budget_range' | 'start_time'
type Answers = Partial<Record<Key, string>>
type Step = { key: Key; question: string; options?: string[] }

const STEPS: Step[] = [
  { key: 'project_type', question: 'Ne yaptırmak istiyorsunuz?', options: ['Web sitesi', 'Özel yazılım', 'Otomasyon sistemi', 'Mevcut siteyi yenileme', 'Henüz emin değilim'] },
  { key: 'project_description', question: 'İhtiyacınızı kısaca anlatır mısınız?' },
  { key: 'project_goal', question: 'Bu projeyle neyi hedefliyorsunuz?', options: ['Daha fazla müşteri almak', 'Daha profesyonel görünmek', 'İş süreçlerini kolaylaştırmak', 'Satış / başvuru toplamak', 'İç sistemi düzenlemek'] },
  { key: 'budget_range', question: 'Tahmini bütçeniz nedir?', options: ['10.000 TL altı', '10.000 - 25.000 TL', '25.000 - 50.000 TL', '50.000 TL üzeri', 'Henüz net değil'] },
  { key: 'start_time', question: 'Ne zaman başlamak istiyorsunuz?', options: ['Hemen', 'Bu hafta', 'Bu ay', 'Daha sonra'] },
]

// Only the five answers are kept between visits, never the name or phone.
// (The previous widget stored both, under the key removed below.)
const STORE = 'trmn_assistant_v2'

function readAnswers(): Answers {
  try {
    localStorage.removeItem('trmn_chatbot_state')
    const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? '{}')
    if (typeof saved !== 'object' || saved === null) return {}
    return Object.fromEntries(STEPS.flatMap(({ key }) => {
      const value = (saved as Record<string, unknown>)[key]
      return typeof value === 'string' ? [[key, value]] : []
    }))
  } catch {
    return {}
  }
}

async function saveToDatabase(answers: Answers, contact: { full_name: string; phone: string; email: string }) {
  const { createClient } = await import('@/lib/supabase/client')
  const { error } = await createClient().from('leads').insert([{ ...answers, ...contact, source: 'Chatbot' }])
  if (error) throw error
}

export function Assistant({ onClose }: { onClose: () => void }) {
  const [answers, setAnswers] = useState<Answers>(readAnswers)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [error, setError] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const openedAt = useRef(0)
  const step = STEPS.find(s => !answers[s.key])
  const answered = STEPS.filter(s => answers[s.key])

  useEffect(() => { openedAt.current = Date.now() }, [])
  // Before paint: the focused button is gone, and Escape needs focus in the panel.
  useLayoutEffect(() => {
    if (status !== 'sent') try { localStorage.setItem(STORE, JSON.stringify(answers)) } catch {}
    // Each question replaces the last one, so move focus along with it.
    const target = panel.current?.querySelector<HTMLElement>('[data-current]')
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  }, [answers, status])

  const answer = (key: Key, value: string) => setAnswers(prev => ({ ...prev, [key]: value }))

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = new FormData(event.currentTarget)
    const text = (name: string) => String(form.get(name) ?? '').trim()
    const contact = { full_name: text('full_name'), phone: text('phone'), email: text('email') }
    const lead = {
      name: contact.full_name, phone: contact.phone, email: contact.email,
      service: answers.project_type, budget: answers.budget_range, timeline: answers.start_time,
      description: answers.project_description, source: 'Chatbot' as const,
    }
    const check = validateLead(lead)
    if (!check.ok) { setError(Object.values(check.errors)[0]); return }

    setError('')
    setStatus('sending')
    // Two independent channels: the request is lost only if both fail.
    const [stored, notified] = await Promise.allSettled([
      saveToDatabase(answers, contact),
      submitLead({ ...lead, honeypot: text('website'), elapsedMs: Date.now() - openedAt.current }),
    ])
    if (stored.status === 'fulfilled' || (notified.status === 'fulfilled' && notified.value.ok)) {
      // Cleared here, not in an effect: the panel may have been closed meanwhile.
      try { localStorage.removeItem(STORE) } catch {}
      setStatus('sent')
    } else {
      setStatus('idle')
      setError('Talebiniz gönderilemedi. Lütfen tekrar deneyin veya WhatsApp’tan yazın.')
    }
  }

  return (
    <div
      ref={panel} tabIndex={-1} className={styles.panel} role="dialog" aria-labelledby="asistan-baslik"
      onKeyDown={e => { if (e.key === 'Escape') onClose() }}
    >
      <div className={styles.head}>
        <h2 id="asistan-baslik">Proje asistanı</h2>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Kapat"><X size={22} aria-hidden /></button>
      </div>

      <div className={styles.body}>
        <p className={styles.intro}>Beş kısa soru. Yanıtlarınız doğrudan ekibimize iletilir.</p>
        <dl className={styles.log}>
          {answered.map(s => (
            <div key={s.key}><dt>{s.question}</dt><dd>{answers[s.key]}</dd></div>
          ))}
        </dl>

        {status === 'sent' ? (
          <div role="status">
            <p tabIndex={-1} data-current className={styles.question}>Talebiniz alındı.</p>
            <p>Projenizi inceleyip en kısa sürede size döneceğiz. Beklemek istemezseniz WhatsApp’tan devam edebilirsiniz.</p>
            <a href={whatsapp('Merhaba, sitedeki asistandan teklif talebi bıraktım.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary">WhatsApp’tan devam et</a>
          </div>
        ) : step?.options ? (
          <div role="group" aria-labelledby="asistan-soru">
            <p id="asistan-soru" tabIndex={-1} data-current className={styles.question}>{step.question}</p>
            <div className={styles.options}>
              {step.options.map(option => (
                <button key={option} type="button" onClick={() => answer(step.key, option)}>{option}</button>
              ))}
            </div>
          </div>
        ) : step ? (
          <form className={styles.form} onSubmit={e => {
            e.preventDefault()
            const value = String(new FormData(e.currentTarget).get('answer') ?? '').trim()
            if (value) answer(step.key, value)
          }}>
            <label htmlFor="asistan-yanit" className={styles.question}>{step.question}</label>
            <textarea id="asistan-yanit" name="answer" data-current className="input" required maxLength={2000} rows={4} />
            <button className="btn btn-primary">Devam et</button>
          </form>
        ) : (
          <form className={styles.form} onSubmit={send} noValidate>
            <p tabIndex={-1} data-current className={styles.question}>Size nasıl ulaşalım?</p>
            <div className="field"><label htmlFor="asistan-ad">Ad soyad</label><input id="asistan-ad" name="full_name" autoComplete="name" className="input" /></div>
            <div className="field"><label htmlFor="asistan-tel">Telefon</label><input id="asistan-tel" name="phone" type="tel" inputMode="tel" autoComplete="tel" className="input" /></div>
            <div className="field"><label htmlFor="asistan-eposta">E-posta <span className="hint">(isteğe bağlı)</span></label><input id="asistan-eposta" name="email" type="email" autoComplete="email" spellCheck={false} className="input" /></div>
            <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden hidden />
            {error ? <p className="error-text" role="alert">{error}</p> : null}
            <button className="btn btn-primary" aria-disabled={status === 'sending'}>{status === 'sending' ? 'Gönderiliyor…' : 'Talebi gönder'}</button>
          </form>
        )}

        {answered.length > 0 && status === 'idle' ? (
          <button type="button" className={`link ${styles.restart}`} onClick={() => { setError(''); setAnswers({}) }}>Baştan başla</button>
        ) : null}
      </div>
    </div>
  )
}
