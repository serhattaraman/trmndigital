import { Rows } from '@/components/site/Blocks'
import { PageHead } from '@/components/site/PageHead'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Gizlilik Politikası | TRMN Digital',
  description: 'TRMN Digital web sitesi gizlilik politikası ve kişisel veri işleme hakkında bilgilendirme.',
  path: '/gizlilik-politikasi',
  index: false,
})

// Legal text: change only with the owner's approval.
const SECTIONS = [
  { title: "1. Toplanan Bilgiler", text: "Web sitemizi ziyaret ettiğinizde veya iletişim formunu doldurduğunuzda ad-soyad, telefon numarası, e-posta adresi ve proje açıklaması gibi bilgiler toplanabilir. Bu bilgiler yalnızca proje değerlendirmesi ve iletişim amaçlı kullanılır." },
  { title: "2. Bilgilerin Kullanımı", text: "Toplanan kişisel bilgiler; proje teklifleri hazırlamak, iletişim kurmak ve hizmet sunmak amacıyla kullanılır. Bilgileriniz hiçbir üçüncü tarafla ticari amaçla paylaşılmaz." },
  { title: "3. Çerezler", text: "Sitemiz, temel site işlevselliği ve analitik amaçlarla çerez kullanabilir. Çerezleri tarayıcı ayarlarınızdan yönetebilirsiniz. Çerezler hakkında detaylı bilgi için KVKK sayfamızı inceleyebilirsiniz." },
  { title: "4. Veri Güvenliği", text: "Kişisel verilerinizin güvenliği için uygun teknik ve idari önlemler alınmaktadır. Verileriniz, güvenli sunucular üzerinde saklanmakta ve yetkisiz erişime karşı korunmaktadır." },
  { title: "5. Haklarınız", text: "KVKK kapsamında verilerinize erişim, düzeltme, silme ve işlemeye itiraz haklarına sahipsiniz. Bu haklarınızı kullanmak için serhat_212048@hotmail.com adresine yazabilirsiniz." },
  { title: "6. İletişim", text: "Gizlilik politikamız hakkında sorularınız için: serhat_212048@hotmail.com — Serhat Taraman, Bağlar / Diyarbakır" },
]

export default function PrivacyPage() {
  return (
    <>
      <PageHead current="Gizlilik politikası" title="Gizlilik Politikası" lead="Son güncelleme: Nisan 2025" />
      <div className="container" style={{ paddingBlock: 'var(--section)' }}><Rows items={SECTIONS} /></div>
    </>
  )
}
