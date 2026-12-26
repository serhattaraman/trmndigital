'use client'
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { NEEDS } from '@/lib/content/needs'
import { submitLead } from '@/lib/lead/client'
import { validateLead, type LeadSource } from '@/lib/lead/validate'
import styles from './LeadForm.module.css'

type Errors = Record<string, string>

function Field({ name, label, optional, error, children }: {
  name: string; label: string; optional?: true; error?: string
  children: (props: { id: string; name: string; className: string; 'aria-invalid'?: true; 'aria-describedby'?: string }) => ReactNode
}) {
  const id = `form-${name}`
  return (
    <div className="field">
      <label htmlFor={id}>{label}{optional ? <span className="hint"> (isteğe bağlı)</span> : null}</label>
      {children({ id, name, className: 'input', ...(error ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-hata` } : {}) })}
      {error ? <p id={`${id}-hata`} className="error-text">{error}</p> : null}
    </div>
  )
}

function Options({ placeholder, values }: { placeholder: string; values: string[] }) {
  return <><option value="">{placeholder}</option>{values.map(value => <option key={value}>{value}</option>)}</>
}

/** Validation, submission and errors shared by both forms. */
function useLeadForm(source: LeadSource) {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [failure, setFailure] = useState('')
  const [sending, setSending] = useState(false)
  const renderedAt = useRef(0)
  useEffect(() => { renderedAt.current = Date.now() }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const text = (name: string) => String(data.get(name) ?? '').trim()
    const company = text('company')
    const lead = {
      name: text('name'), phone: text('phone'), email: text('email'), service: text('service'),
      budget: text('budget'), timeline: text('timeline'), source,
      // /api/lead has no company field; it travels at the top of the message.
      description: [company && `Firma: ${company}`, text('description')].filter(Boolean).join('\n\n'),
    }
    const check = validateLead(lead)
    const found: Errors = check.ok ? {} : { ...check.errors }
    if (!text('description')) found.description = 'Lütfen projenizi birkaç cümleyle anlatın.'
    setErrors(found)
    setFailure('')
    const firstInvalid = [...form.elements].find(el => (el as HTMLInputElement).name in found)
    if (firstInvalid) { (firstInvalid as HTMLElement).focus(); return }

    setSending(true)
    const result = await submitLead({ ...lead, honeypot: text('website'), elapsedMs: Date.now() - renderedAt.current })
    if (result.ok) { router.push('/tesekkurler'); return } // stays "sending" until the page changes
    setSending(false)
    setFailure(result.error)
  }
  return { errors, failure, sending, onSubmit }
}

const never = () => () => {}
/** False in the server HTML and until React has taken over the form. */
const useReady = () => useSyncExternalStore(never, () => true, () => false)

function Shell({ form, submitLabel, children }: { form: ReturnType<typeof useLeadForm>; submitLabel: string; children: ReactNode }) {
  // Before that, a submit would be the browser's own and put the answers in the URL.
  const ready = useReady()
  return (
    <form className={styles.form} onSubmit={form.onSubmit} noValidate>
      {children}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden hidden />
      <noscript><p>Form için JavaScript gerekiyor. Bize telefon veya WhatsApp’tan da ulaşabilirsiniz.</p></noscript>
      <div aria-live="polite">{form.failure ? <p className={styles.failure}>{form.failure}</p> : null}</div>
      <div className={styles.submit}>
        <button className="btn btn-primary" disabled={!ready} aria-disabled={form.sending}>{form.sending ? 'Gönderiliyor…' : submitLabel}</button>
        <p>Bilgileriniz yalnızca bu görüşme için kullanılır. <Link href="/gizlilik-politikasi" className="link">Gizlilik politikası</Link></p>
      </div>
    </form>
  )
}

function ContactFields({ errors }: { errors: Errors }) {
  return (
    <>
      <Field name="name" label="Ad soyad" error={errors.name}>{p => <input {...p} autoComplete="name" required />}</Field>
      <Field name="phone" label="Telefon" error={errors.phone}>{p => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="05xx xxx xx xx" required />}</Field>
      <Field name="email" label="E-posta" optional error={errors.email}>{p => <input {...p} type="email" autoComplete="email" spellCheck={false} />}</Field>
    </>
  )
}

const readNeed = () => NEEDS.find(need => need.key === new URLSearchParams(window.location.search).get('ihtiyac'))?.label ?? ''

export function ContactForm() {
  const form = useLeadForm('İletişim Formu')
  // The page is static, so the address is read in the browser.
  const need = useSyncExternalStore(never, readNeed, () => '')
  return (
    <Shell form={form} submitLabel="Mesajı gönder">
      <ContactFields errors={form.errors} />
      <Field name="service" label="Konu" optional error={form.errors.service}>
        {p => (
          <select {...p} key={need} defaultValue={need}>
            <option value="">Seçin</option>
            <optgroup label="Kolaylaştırmak istediğiniz iş">{NEEDS.map(item => <option key={item.key}>{item.label}</option>)}</optgroup>
            <optgroup label="Hizmet">{['Özel Yazılım', 'Kurumsal Web Tasarım', 'Google Ads Yönetimi', 'Bakım & Teknik Destek', 'Diğer / Bilmiyorum'].map(item => <option key={item}>{item}</option>)}</optgroup>
          </select>
        )}
      </Field>
      <div>
        <Field name="description" label="Projeniz" error={form.errors.description}>{p => <textarea {...p} rows={6} maxLength={1900} required placeholder="Bugün nasıl yapıyorsunuz, ne değişsin istiyorsunuz?" />}</Field>
      </div>
    </Shell>
  )
}

export function QuoteForm() {
  const form = useLeadForm('Proje Başlat Formu')
  return (
    <Shell form={form} submitLabel="Teklif iste">
      <ContactFields errors={form.errors} />
      <Field name="company" label="Firma" optional>{p => <input {...p} autoComplete="organization" maxLength={80} />}</Field>
      <div>
        <Field name="service" label="Hangi hizmete ihtiyacınız var?" optional error={form.errors.service}>
          {p => <select {...p}><Options placeholder="Seçin" values={['Kurumsal Web Tasarım', 'Google Ads Yönetimi', 'Özel Yönetim Paneli', 'CRM / ERP Sistemleri', 'Eğitim Yönetim Sistemi', 'İş Takip & Raporlama', 'Yapay Zekâ & Ajanlar', 'Otomasyon & Entegrasyon', 'Bakım & Teknik Destek', 'Diğer / Birden Fazla']} /></select>}
        </Field>
      </div>
      <div>
        <Field name="description" label="Projeniz" error={form.errors.description}>
          {p => <textarea {...p} rows={7} maxLength={1900} required placeholder="Bugün nasıl çalışıyorsunuz, neyin değişmesini istiyorsunuz? Kaç kişi kullanacak?" />}
        </Field>
      </div>
      <Field name="budget" label="Bütçe" optional error={form.errors.budget}>
        {p => <select {...p}><Options placeholder="Seçin" values={['5.000 — 10.000 ₺', '10.000 — 25.000 ₺', '25.000 — 50.000 ₺', '50.000 ₺ ve üzeri', 'Belirlemedim']} /></select>}
      </Field>
      <Field name="timeline" label="Ne zaman hazır olmalı?" optional error={form.errors.timeline}>
        {p => <select {...p}><Options placeholder="Seçin" values={['En kısa sürede (acil)', '1 ay içinde', '1-3 ay içinde', '3 ay ve üzeri', 'Esnek']} /></select>}
      </Field>
    </Shell>
  )
}
