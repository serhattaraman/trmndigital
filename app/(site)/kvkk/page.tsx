import { Rows } from '@/components/site/Blocks'
import { PageHead } from '@/components/site/PageHead'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'KVKK & Çerez Politikası | TRMN Digital',
  description: 'Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında aydınlatma metni ve çerez politikası.',
  path: '/kvkk',
  index: false,
})

// Legal text: change only with the owner's approval.
const SECTIONS = [
  { title: "Veri Sorumlusu", text: "Serhat Taraman (TRMN Dijital), veri sorumlusu sıfatıyla, kişisel verilerinizi 6698 sayılı KVKK'ya uygun biçimde işlemektedir. Adres: Bağlar / Diyarbakır. E-posta: serhat_212048@hotmail.com" },
  { title: "İşlenen Kişisel Veriler", text: "Ad-soyad, e-posta adresi, telefon numarası, firma adı ve proje detayları. Bu veriler; iletişim formu, teklif formu veya doğrudan iletişim yoluyla toplanmaktadır." },
  { title: "Kişisel Verilerin İşlenme Amacı", text: "Toplanan veriler; proje değerlendirmesi yapmak, teklif hazırlamak, hizmet sunmak ve yasal yükümlülükleri yerine getirmek amacıyla işlenmektedir." },
  { title: "Kişisel Verilerin Aktarılması", text: "Kişisel verileriniz, açık rızanız olmaksızın üçüncü taraflarla paylaşılmamaktadır. Yasal zorunluluk halleri bu kapsamın dışındadır." },
  { title: "Çerez Politikası", text: "Sitemiz; oturum çerezleri (zorunlu) ve analitik çerezler (Google Analytics) kullanmaktadır. Analitik çerezler tercihlerinize göre kabul veya reddedilebilir. Tarayıcı ayarlarınızdan çerezleri yönetebilirsiniz." },
  { title: "Veri Sahibinin Hakları (Madde 11)", text: "KVKK Madde 11 kapsamında; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlendiyse bilgi talep etme, işlenme amacını öğrenme, aktarım bilgilerini talep etme, yanlış işleme halinde düzeltme, silinmesini talep etme ve işlemeye itiraz haklarına sahipsiniz." },
]

export default function KvkkPage() {
  return (
    <>
      <PageHead current="KVKK" title="KVKK Aydınlatma Metni & Çerez Politikası" lead="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında hazırlanmıştır." />
      <div className="container" style={{ paddingBlock: 'var(--section)' }}><Rows items={SECTIONS} /></div>
    </>
  )
}
