import { Cta } from '@/components/site/Cta'
import { PageHead } from '@/components/site/PageHead'
import { STEPS } from '@/lib/content/process'
import { pageMeta } from '@/lib/seo'
import styles from './surec.module.css'

export const metadata = pageMeta({
  title: 'Proje Süreci | Nasıl Çalışıyoruz? — TRMN Digital',
  description: '7 adımda web sitesi ve özel yazılım geliştirme sürecimiz. İhtiyaç analizinden yayına almaya kadar şeffaf, öngörülebilir proje yönetimi.',
  path: '/surec',
})

export default function ProcessPage() {
  return (
    <>
      <PageHead current="Süreç" title="Projeniz yedi adımda hayata geçer" lead="Her adımda ne yapıldığını, elinize ne geçtiğini ve bizim sizden ne beklediğimizi bilirsiniz." />
      <div className="container">
        <ol className={styles.steps}>
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <span className={styles.number} aria-hidden>{i + 1}</span>
              <div><h2>{step.title}</h2><p>{step.text}</p></div>
              <div>
                <h3>Çıktılar</h3><ul>{step.details.map(item => <li key={item}>{item}</li>)}</ul>
                <h3>Sizden</h3><p>{step.fromYou}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <Cta title="İlk adım bir görüşme" text="Ücretsizdir ve taahhüt gerektirmez." />
    </>
  )
}
