import type { Item, Question } from '@/components/site/Blocks'

type Visual =
  | { kind: 'project'; slug: string }
  | { kind: 'compare'; before: string[]; after: string[] }
  | { kind: 'flow'; steps: { label: string; items: string[] }[] }

export type Service = {
  slug: string
  title: string
  metaDesc: string
  lead: string
  about: string
  problems: Item[]
  whoFor: string[]
  deliverables: string[]
  faqs: Question[]
  visual: Visual
  relatedProjects: string[]
  /** Set when another page is the main address for the same topic. */
  canonical?: string
}

const RAPOLA = 'rapola-aday-takip-egitim-yonetim-platformu'
const RAPOLA_TEACHER = 'rapola-ogretmen-paneli'
const EDU = 'eduplatform-online-e-itim-ve-renci-y-netim-sistemi'
const FORUM = 'bestjobsgermany-almanya-rehber-ve-topluluk-platformu'
const PASSWORDS = 'toplu-sifre-olusturucu-otomasyon-paneli'
const VIDEO = 'video-yonetim-sistemi-zoom-kayit'
const FILES = 'fileforge-pdf-converter-platformu'
const MOVERS = 'ferhat-cimen-nakliye-web-sitesi'
const BOILER = 'firat-efe-kombi-teknik-servis'
const FITNESS = 'sedat-haznedar-fitness-online-kocluk-platformu'

export const SERVICES: Service[] = [
  {
    slug: 'ozel-yazilim',
    title: 'Özel yazılım geliştirme',
    metaDesc: 'İşletmenizin sürecine göre sıfırdan geliştirilen web tabanlı yazılımlar: yönetim paneli, takip sistemi, entegrasyon. Diyarbakır ve Türkiye geneli.',
    lead: 'Hazır program işinize uymuyorsa, işinize uyan programı yazarız.',
    about: 'Önce sürecinizi öğreniriz: kim neyi, nerede, hangi sırayla yapıyor. Sonra yalnızca ihtiyaç duyduğunuz ekranları ve kuralları içeren, tarayıcıdan çalışan bir sistem geliştiririz.',
    problems: [
      { title: 'Programa göre çalışmak', text: 'Hazır yazılım süreci dayatır; ekip eksikleri Excel ve WhatsApp ile kapatır.' },
      { title: 'Aynı veriyi iki kez girmek', text: 'Sistemler birbiriyle konuşmadığında her bilgi elle taşınır ve hata çoğalır.' },
      { title: 'Büyüyünce tıkanmak', text: 'Yeni şube, yeni rol veya yeni rapor gerektiğinde paket program sınırına dayanır.' },
    ],
    whoFor: ['Kendine özgü bir iş akışı olan firmalar', 'Birden fazla programı elle eşleştiren ekipler', 'Rol ve yetki ayrımına ihtiyaç duyan kurumlar', 'Kendi dijital ürününü çıkarmak isteyen girişimler'],
    deliverables: ['Sürecinize göre tasarlanmış ekranlar', 'Rol tabanlı yetkilendirme', 'Raporlar ve dışa aktarma', 'Mevcut sistemlerinizle API entegrasyonu', 'Kullanım eğitimi ve erişim bilgileri', 'Yeni modül eklenebilen bir yapı'],
    faqs: [
      { q: 'Özel yazılım ne kadar sürer?', a: 'Kapsama göre genellikle 6–16 hafta. Başlangıçta yazılı bir zaman planı paylaşırız.' },
      { q: 'Hazır sistem bana yeter mi?', a: 'Standart bir ihtiyaç için çoğu zaman yeter ve bunu size açıkça söyleriz. Süreciniz size özgüyse ya da birkaç programı birlikte kullanmak zorundaysanız özel yazılım anlam kazanır.' },
      { q: 'Sonradan özellik eklenebilir mi?', a: 'Evet. Sistemi modüler kurarız; yeni ekran ve kurallar mevcut yapının üzerine eklenir.' },
    ],
    visual: { kind: 'project', slug: RAPOLA },
    relatedProjects: [RAPOLA, FILES, FORUM],
  },
  {
    slug: 'yonetim-paneli',
    title: 'Özel yönetim paneli',
    metaDesc: 'Özel admin paneli ve yönetim paneli geliştirme. Rol tabanlı yetkilendirme, güncel veri ve özel raporlar.',
    lead: 'İşletmenizin verilerini tek ekrandan, herkes kendi yetkisi kadar görsün.',
    about: 'Her işletmenin iç süreçleri farklıdır. Operasyonunuza, veri yapınıza ve ekip düzeninize göre tasarlanan bir panel, bilgiyi aramak yerine kullanmanızı sağlar.',
    problems: [
      { title: 'Genel amaçlı paneller', text: 'İş akışınıza uymayan alanlar, kullanmadığınız menüler ve eksik kalan tek bir ekran.' },
      { title: 'Excel ve e-posta', text: 'Hangi dosyanın güncel olduğu belli değildir; ölçeklenmez ve hataya açıktır.' },
      { title: 'Kontrolsüz paylaşım', text: 'Herkesin her şeyi gördüğü dosyalar veri güvenliği riski taşır.' },
    ],
    whoFor: ['Çok kullanıcılı operasyonlar', 'Veri yoğun işletmeler', 'Eğitim ve kurs merkezleri', 'Hizmet sektörü firmaları'],
    deliverables: ['Rol tabanlı erişim', 'Güncel göstergeler ve raporlar', 'Excel ve PDF çıktısı', 'Bildirimler', 'Telefonda çalışan ekranlar', 'Güvenli kimlik doğrulama'],
    faqs: [
      { q: 'Yönetim paneli ne kadar sürede hazır olur?', a: 'Kapsama göre 4–16 hafta. Başlangıçta teslimat planı belirlenir.' },
      { q: 'Kaç kişi kullanabilir?', a: 'Kullanıcı sayısını biz sınırlamayız. Erişimler rollere göre düzenlenir.' },
      { q: 'Mevcut sistemimizle çalışır mı?', a: 'Sisteminizin API’si veya erişilebilir bir veritabanı varsa bağlantı kurulabilir. Bunu analiz aşamasında netleştiririz.' },
      { q: 'Sonradan özellik eklenebilir mi?', a: 'Evet, modüler yapı sayesinde yeni özellikler eklenebilir.' },
    ],
    visual: { kind: 'project', slug: EDU },
    relatedProjects: [EDU, RAPOLA_TEACHER, PASSWORDS],
  },
  {
    slug: 'crm-erp',
    title: 'CRM ve ERP sistemleri',
    metaDesc: 'Müşteri, teklif, stok ve finans süreçlerini tek sistemde toplayan özel CRM ve ERP yazılımları. Diyarbakır ve Türkiye geneli.',
    lead: 'Müşteri, teklif, stok ve ödeme aynı kaydın parçaları olsun.',
    about: 'CRM müşteriyle ilişkinizi, ERP içerideki kaynakları yönetir. İkisini ayrı programlarda tutmak yerine, ihtiyacınız olan modülleri tek veritabanı üzerinde birleştiririz.',
    problems: [
      { title: 'Takipsiz kalan teklifler', text: 'Kime ne zaman teklif verildiği kişilerin hafızasında kalır.' },
      { title: 'Stok ile satışın kopması', text: 'Satılan ürün ile depodaki sayı ancak ay sonunda karşılaştırılır.' },
      { title: 'Kişiye bağlı bilgi', text: 'Çalışan ayrıldığında müşteri geçmişi de onunla gider.' },
    ],
    whoFor: ['Satış ekibi olan firmalar', 'Stok ve sipariş yöneten işletmeler', 'Teklifle çalışan hizmet şirketleri', 'Birden fazla şubesi olan kurumlar'],
    deliverables: ['Müşteri kartı ve görüşme geçmişi', 'Teklif ve fatura takibi', 'Stok ve süreç yönetimi', 'Ekip yetkilendirme', 'Satış ve performans raporları', 'Mevcut verinin aktarımı'],
    faqs: [
      { q: 'Hepsini birden mi almak gerekiyor?', a: 'Hayır. En çok zaman kaybettiren modülle başlar, sistem oturdukça genişletiriz.' },
      { q: 'Excel’deki verilerimiz aktarılır mı?', a: 'Evet. Aktarımdan önce verinin nasıl temizleneceğini birlikte belirleriz.' },
      { q: 'Muhasebe programımızla bağlanır mı?', a: 'Programınızın sunduğu bağlantı yöntemine bağlıdır. Analiz aşamasında kontrol edip net yanıt veririz.' },
    ],
    visual: { kind: 'compare', before: ['Müşteri notları telefonda', 'Teklifler ayrı dosyalarda', 'Stok sayımı elle', 'Rapor için veri toplama'], after: ['Tek müşteri kartı', 'Durumu görünen teklifler', 'Satışla birlikte güncellenen stok', 'Hazır raporlar'] },
    relatedProjects: [RAPOLA, RAPOLA_TEACHER],
  },
  {
    slug: 'crm-operasyon',
    title: 'CRM ve operasyon takibi',
    metaDesc: 'Aday, müşteri ve başvuru süreçlerini adım adım takip eden özel CRM ve operasyon yazılımı.',
    lead: 'Her başvurunun nerede olduğunu, sırada ne olduğunu ve kimin ilgilendiğini görün.',
    about: 'Aday, müşteri ya da başvuru; ortak nokta, birden fazla adımdan geçen bir süreçtir. Bu adımları sisteme tanımlar, her kaydın geçmişini ve sonraki işini görünür hale getiririz.',
    problems: [
      { title: 'Yarıda kalan süreçler', text: 'Evrak bekleyen ya da aranması gereken kayıtlar gözden kaçar.' },
      { title: 'Belirsiz sorumluluk', text: 'Bir kaydın kimde olduğu ancak sorarak öğrenilir.' },
      { title: 'Ölçülemeyen kaynaklar', text: 'Başvuruların hangi kanaldan geldiği ve hangisinin sonuç verdiği bilinmez.' },
    ],
    whoFor: ['İnsan kaynakları ve danışmanlık firmaları', 'Yurt dışı işe alım süreci yürütenler', 'Çok adımlı satış yapan ekipler', 'Başvuru toplayan kurumlar'],
    deliverables: ['Adım adım süreç takibi', 'Görev ve sorumlu atama', 'Belge ve not geçmişi', 'Kaynak ve dönüşüm raporları', 'Rol bazlı ekranlar', 'Hatırlatmalar'],
    faqs: [
      { q: 'Süreç adımlarını kendimiz değiştirebilir miyiz?', a: 'İstenirse adımların yönetim panelinden düzenlenebildiği bir yapı kurarız.' },
      { q: 'Birden fazla ekip aynı kaydı görebilir mi?', a: 'Evet. Her rolün hangi alanları görüp değiştirebileceği ayrı ayrı tanımlanır.' },
    ],
    visual: { kind: 'project', slug: RAPOLA },
    relatedProjects: [RAPOLA, FORUM],
  },
  {
    slug: 'is-takip-raporlama',
    title: 'İş takip ve raporlama sistemi',
    metaDesc: 'Görevleri, personeli ve performansı tek panelden izleyen özel iş takip ve raporlama yazılımı.',
    lead: 'İşin durumunu sormadan görün, raporu hazırlamadan alın.',
    about: 'Görevler, sorumlular ve tarihler tek yerde tutulduğunda rapor kendiliğinden oluşur. Ekibinizin zaten yaptığı işi kayda geçiren, karar için gereken göstergeleri öne çıkaran bir sistem kurarız.',
    problems: [
      { title: 'Rapor için kaybedilen saatler', text: 'Her hafta aynı veriler farklı dosyalardan elle derlenir.' },
      { title: 'Geç fark edilen gecikmeler', text: 'Bir işin geciktiği, müşteri aradığında anlaşılır.' },
      { title: 'Farklı rakamlar', text: 'İki kişi aynı soruya iki farklı dosyadan cevap verir.' },
    ],
    whoFor: ['Saha ve ofis ekibi olan işletmeler', 'Aynı anda çok iş yürüten firmalar', 'Haftalık veya aylık rapor hazırlayan yöneticiler'],
    deliverables: ['Görev ve durum takibi', 'Performans göstergeleri', 'Grafik ve tablolar', 'Excel ve PDF çıktısı', 'Geciken iş uyarıları', 'Telefondan erişim'],
    faqs: [
      { q: 'Ekibimiz kullanmaya alışır mı?', a: 'Ekranları mevcut alışkanlığınıza göre tasarlar, teslimde eğitim veririz.' },
      { q: 'Eski raporlarımızı alabilir miyiz?', a: 'Kullandığınız rapor biçimlerini sisteme aynen tanımlayabiliriz.' },
    ],
    visual: { kind: 'project', slug: RAPOLA_TEACHER },
    relatedProjects: [RAPOLA, RAPOLA_TEACHER],
  },
  {
    slug: 'egitim-yonetim',
    title: 'Eğitim yönetim sistemi',
    metaDesc: 'Öğrenci, ders, yoklama, sınav ve eğitmen süreçlerini yöneten özel eğitim yönetim sistemi geliştirme.',
    lead: 'Kayıttan sınava, bütün eğitim sürecini tek yerden yürütün.',
    about: 'Kurs, akademi ve online eğitim veren kurumlar için geliştirdiğimiz sistemlerde öğrenci, eğitmen ve yönetici aynı veriye kendi ekranından bakar. En çok deneyimimizin olduğu alanlardan biridir.',
    problems: [
      { title: 'Dağınık araçlar', text: 'Yoklama bir yerde, ders kayıtları başka yerde, notlar üçüncü bir yerde durur.' },
      { title: 'Geç fark edilen devamsızlık', text: 'Desteğe ihtiyacı olan öğrenci dönem sonunda ortaya çıkar.' },
      { title: 'Elle hesaplanan hakediş', text: 'Eğitmen ödemeleri her ay yeniden derlenir.' },
    ],
    whoFor: ['Dil kursları ve akademiler', 'Online eğitim veren kurumlar', 'Mesleki eğitim merkezleri', 'Kurum içi eğitim ekipleri'],
    deliverables: ['Öğrenci ve eğitmen panelleri', 'Ders takvimi ve yoklama', 'Sınav, quiz ve ödev', 'Ders kaydı arşivi', 'Katılım ve başarı raporları', 'Hakediş hesaplama'],
    faqs: [
      { q: 'Zoom ile çalışır mı?', a: 'Zoom ders kayıtlarını gruplara göre düzenleyen bir sistem geliştirdik. Kapsamı ihtiyacınıza göre belirleriz.' },
      { q: 'Öğrenciler telefondan girebilir mi?', a: 'Evet, ekranlar telefon tarayıcısında çalışacak şekilde tasarlanır.' },
    ],
    visual: { kind: 'project', slug: EDU },
    relatedProjects: [EDU, RAPOLA_TEACHER, VIDEO],
  },
  {
    slug: 'otomasyon',
    title: 'Süreç otomasyonu ve entegrasyon',
    metaDesc: 'Tekrarlayan işleri otomatikleştiren yazılımlar, API entegrasyonları, bildirim ve veri aktarımı çözümleri.',
    lead: 'Her gün aynı şekilde yapılan işi bir kez tarif edin, gerisini sistem yapsın.',
    about: 'Bir formdan gelen bilgiyi başka programa yazmak, aynı mesajı yüz kişiye göndermek, dosyaları tek tek adlandırmak. Kuralı belli olan her iş otomatikleştirilebilir.',
    problems: [
      { title: 'Kopyala yapıştır', text: 'Nitelikli çalışanların zamanı veri taşımaya gider.' },
      { title: 'Unutulan adımlar', text: 'Yoğun günlerde bir bildirim ya da kayıt atlanır.' },
      { title: 'Birbirini tanımayan programlar', text: 'Kullandığınız araçlar tek başına iyi, birlikte zahmetlidir.' },
    ],
    whoFor: ['Aynı işlemi her gün tekrarlayan ekipler', 'Birden fazla programı birlikte kullanan firmalar', 'Toplu mesaj ve kayıt yöneten kurumlar'],
    deliverables: ['İş akışı analizi', 'API entegrasyonları', 'E-posta, SMS ve Telegram bildirimleri', 'Toplu işlem araçları', 'Zamanlanmış raporlar', 'Hata kaydı ve uyarı'],
    faqs: [
      { q: 'Hangi programlarla bağlantı kurabilirsiniz?', a: 'API sunan çoğu servisle. Kullandığınız programların listesini paylaşırsanız hangisinin uygun olduğunu söyleriz.' },
      { q: 'Yapay zekâ kullanıyor musunuz?', a: 'İşe yaradığı yerde evet. Eğitim platformlarımızda öğrenci sorularını yanıtlayan asistanlar geliştirdik. Kuralı net olan işlerde ise düz otomasyon daha güvenilir ve ucuzdur.' },
      { q: 'Bir şey ters giderse ne olur?', a: 'Her çalıştırma kaydedilir; hata olduğunda belirlediğiniz kişiye bildirim gider.' },
    ],
    visual: { kind: 'flow', steps: [{ label: 'Gelen', items: ['Web formu', 'E-posta', 'Excel dosyası', 'Başka bir program'] }, { label: 'Kural', items: ['Kontrol et', 'Eşleştir', 'Yönlendir'] }, { label: 'Sonuç', items: ['Kayıt doğru yere yazılır', 'İlgili kişi haberdar olur', 'Rapor güncellenir'] }] },
    relatedProjects: [PASSWORDS, VIDEO, FILES],
  },
  {
    slug: 'yapay-zeka',
    title: 'Yapay zekâ ve akıllı ajanlar',
    metaDesc: 'İşletmeler için yapay zekâ ajanları: belge okuma, müşteri sorularını yanıtlama, yanıt ve teklif taslağı hazırlama. Kararı size bırakan, sisteminize bağlı çözümler.',
    lead: 'Okuma, ayırma ve hazırlama işini ajana verirsiniz. Karar sizde kalır.',
    about: 'Ajan, belirlediğiniz bir işi baştan sona yürüten yazılımdır. Gelen belgeyi okur, soruyu elinizdeki bilgiyle yanıtlar ya da taslak hazırlar; emin olmadığında size sorar.',
    problems: [
      { title: 'Aynı sorulara tekrar tekrar yanıt', text: 'Sipariş durumu, fiyat, randevu: ekip günün büyük bölümünü aynı yanıtları yazarak geçirir.' },
      { title: 'Elle okunan belgeler', text: 'Fatura, form ve sözleşmedeki bilgiler gözle okunup başka bir ekrana yazılır.' },
      { title: 'Her aracı ayrı denemek', text: 'Sohbet araçları müşteri kayıtlarınızı görmez; yanıtı alıp yine elle taşırsınız.' },
    ],
    whoFor: ['Çok sayıda benzer mesaj alan işletmeler', 'Belge ve form işleyen ofisler', 'Kendi bilgisiyle konuşan bir asistan isteyen ekipler', 'Hazır araçları sistemine bağlayamayan firmalar'],
    deliverables: ['Tek bir işi eksiksiz yapan ajan', 'Kendi belgelerinize dayanan yanıtlar', 'Onay adımı ve işlem kaydı', 'CRM, e-posta veya panel bağlantısı', 'Hangi verinin nereye gittiğini gösteren özet', 'Deneme dönemi ve düzeltmeler'],
    faqs: [
      { q: 'Yapay zekâ yanlış yanıt verirse ne olur?', a: 'Verebilir. Bu yüzden önemli adımlara onay koyarız, ajanı yalnızca sizin kaynaklarınızla sınırlarız ve her işlemin kaydını tutarız.' },
      { q: 'Verilerimiz nereye gidiyor?', a: 'Kullanılacak modeli ve verinin nerede işlendiğini başlamadan yazılı olarak paylaşırız. Kişisel verileri gerekmedikçe modele göndermeyiz.' },
      { q: 'Her işte gerekli mi?', a: 'Hayır. Kuralı belli işler için klasik otomasyon daha ucuz ve daha kesindir. Hangisinin uygun olduğunu ilk görüşmede söyleriz.' },
    ],
    visual: { kind: 'flow', steps: [{ label: 'Gelen', items: ['Mesaj ve e-posta', 'Fatura, form, sözleşme', 'Sık sorulan sorular'] }, { label: 'Ajan', items: ['Okur ve ayırır', 'Taslak hazırlar', 'Emin değilse sorar'] }, { label: 'Siz', items: ['Onaylarsınız veya düzeltirsiniz', 'Yanıt gider, kayıt açılır'] }] },
    relatedProjects: [RAPOLA, EDU],
  },
  {
    slug: 'api-entegrasyon',
    title: 'API ve sistem entegrasyonları',
    metaDesc: 'CRM, muhasebe, form, e-posta ve mevcut yazılımlarınızı API ile bağlıyoruz. Veri bir kez girilir, bağlı sistemlere güvenle aktarılır.',
    lead: 'Kullandığınız programları birbirine bağlarız. Bilgi bir kez girilir, her yerde güncel kalır.',
    about: 'Önce hangi bilginin nerede doğduğunu ve kimin ihtiyaç duyduğunu çıkarırız. Sonra sistemler arasında, hata olduğunda haber veren bir bağlantı kurarız.',
    problems: [
      { title: 'İki programa aynı kayıt', text: 'Müşteri bir yerde açılır, muhasebeye elle yeniden yazılır.' },
      { title: 'Tutmayan rakamlar', text: 'Her sistem başka bir sayı gösterir; hangisinin doğru olduğu tartışılır.' },
      { title: 'Dosyayla aktarım', text: 'Excel indirilir, düzenlenir, yüklenir. Biri unuttuğunda zincir kopar.' },
    ],
    whoFor: ['Birden fazla program kullanan işletmeler', 'Web formunu kendi sistemine bağlamak isteyenler', 'Verisini iş ortaklarıyla paylaşan firmalar', 'Eski yazılımını değiştirmeden genişletmek isteyenler'],
    deliverables: ['Veri haritası: ne, nereden, nereye', 'İki yönlü veya tek yönlü aktarım', 'Hata bildirimi ve yeniden deneme', 'Yetki ve anahtar yönetimi', 'Kendi API’niz için yazılı doküman', 'Aktarım kayıtları'],
    faqs: [
      { q: 'Programımızın API’si yoksa?', a: 'Dosya aktarımı veya veritabanı bağlantısı gibi başka yollar olabilir. Uygun bir yol yoksa bunu baştan söyleriz.' },
      { q: 'Bağlantı koparsa veri kaybolur mu?', a: 'Aktarılamayan kayıtlar beklemeye alınır, bağlantı dönünce yeniden denenir ve size bildirilir.' },
      { q: 'Mevcut sistemimiz değişecek mi?', a: 'Genellikle hayır. Bağlantıyı kullandığınız programların yanına kurarız.' },
    ],
    visual: { kind: 'flow', steps: [{ label: 'Kaynak', items: ['Web formu', 'CRM', 'E-ticaret'] }, { label: 'Bağlantı', items: ['Doğrular', 'Eşleştirir', 'Kaydını tutar'] }, { label: 'Hedef', items: ['Muhasebe', 'Panel ve raporlar', 'Bildirimler'] }] },
    relatedProjects: [VIDEO, PASSWORDS],
  },
  {
    slug: 'form-basvuru',
    title: 'Form ve başvuru sistemi',
    metaDesc: 'Online başvuru, kayıt ve teklif formları; belge yükleme, durum takibi ve bildirimlerle birlikte.',
    lead: 'Başvurular e-posta kutusunda kaybolmasın.',
    about: 'Formun kendisi işin küçük kısmıdır. Asıl değer, gelen başvurunun doğru kişiye ulaşması, belgelerinin toplanması ve sonuçlanana kadar izlenmesidir.',
    problems: [
      { title: 'Eksik bilgi', text: 'Zorunlu alanlar kontrol edilmediği için her başvuru sahibi yeniden aranır.' },
      { title: 'Cevapsız kalanlar', text: 'Gelen kutusuna düşen başvuruya kimin döndüğü bilinmez.' },
      { title: 'Spam', text: 'Korumasız formlar gerçek başvuruları gölgede bırakır.' },
    ],
    whoFor: ['Personel alımı yapan firmalar', 'Kurs ve etkinlik kaydı alanlar', 'Teklif formuyla müşteri kazananlar'],
    deliverables: ['Alan kontrolü olan formlar', 'Belge yükleme', 'Başvuru listesi ve durum takibi', 'E-posta veya Telegram bildirimi', 'Spam koruması', 'Dışa aktarma'],
    faqs: [
      { q: 'Mevcut siteme eklenebilir mi?', a: 'Çoğu sitede mümkündür. Sitenizin altyapısına bakıp yöntemini söyleriz.' },
      { q: 'KVKK açısından uygun mu?', a: 'Aydınlatma metni ve onay kutusu gibi teknik gereklilikleri ekleriz; metinlerin hukuki içeriği için danışmanınızla ilerlemenizi öneririz.' },
    ],
    visual: { kind: 'flow', steps: [{ label: 'Başvuru', items: ['Form doldurulur', 'Belgeler yüklenir', 'Alanlar kontrol edilir'] }, { label: 'Değerlendirme', items: ['Sorumluya düşer', 'Durumu işaretlenir'] }, { label: 'Dönüş', items: ['Başvuru sahibine yanıt verilir', 'Kayıt arşivlenir', 'Raporlara yansır'] }] },
    relatedProjects: [RAPOLA, FORUM],
  },
  {
    slug: 'kurumsal-web-sitesi',
    title: 'Kurumsal web sitesi geliştirme',
    metaDesc: 'SEO odaklı, hızlı, yönetim panelli kurumsal web sitesi geliştirme hizmeti. Diyarbakır ve Türkiye geneli.',
    lead: 'Firmanızı doğru anlatan, hızlı açılan ve kendinizin güncelleyebildiği bir site.',
    about: 'Kurumsal web siteniz çoğu müşterinin sizinle ilk karşılaşmasıdır. Hazır temaya içerik doldurmak yerine, markanıza ve ziyaretçinin sorularına göre tasarlarız.',
    problems: [
      { title: 'Herkese benzeyen temalar', text: 'Rakibinizle aynı şablonu kullanan site sizi ayırt ettirmez.' },
      { title: 'Sonradan eklenen SEO', text: 'Teknik altyapı baştan kurulmazsa düzeltmesi yeniden yapmak kadar sürer.' },
      { title: 'Güncellenemeyen içerik', text: 'Bir telefon numarası için bile geliştirici beklersiniz.' },
    ],
    whoFor: ['Orta ve büyük ölçekli firmalar', 'Yerel hizmet işletmeleri', 'Profesyonel hizmet sunanlar', 'Eğitim kurumları'],
    deliverables: ['Markanıza özel tasarım', 'İçerik yönetim paneli', 'Telefon öncelikli arayüz', 'Teknik SEO ve yapılandırılmış veri', 'Korumalı iletişim formu', 'Ölçüm ve reklam için hazır altyapı'],
    faqs: [
      { q: 'Kurumsal web sitesi ne kadar sürede teslim edilir?', a: 'Kapsama göre 2–4 hafta. Başlangıçta net bir takvim belirlenir.' },
      { q: 'Yönetim paneli dahil mi?', a: 'Evet. İçeriklerinizi, hizmetlerinizi ve iletişim bilgilerinizi kendiniz güncelleyebilirsiniz.' },
      { q: 'SEO çalışması dahil mi?', a: 'Teknik SEO altyapısı (meta etiketler, yapılandırılmış veri, hız) dahildir. İçerik odaklı SEO için ayrı plan yapılabilir.' },
      { q: 'Google Ads için kullanılabilir mi?', a: 'Evet. Google Ads ve Meta kampanyalarına uygun, dönüşümü ölçülebilen bir yapıyla teslim edilir.' },
    ],
    visual: { kind: 'project', slug: BOILER },
    relatedProjects: [BOILER, MOVERS, FITNESS],
  },
  {
    slug: 'landing-page',
    title: 'Landing page tasarımı',
    metaDesc: 'Google Ads ve Meta reklamları için hızlı açılan, tek hedefe odaklı landing page (açılış sayfası) tasarımı.',
    lead: 'Reklama tıklayan kişi, aradığını ilk ekranda bulsun.',
    about: 'Açılış sayfası tek bir soruya cevap verir ve tek bir işlem ister. Reklam metniyle aynı dili konuşan, hızlı açılan ve sonucu ölçülen sayfalar hazırlarız.',
    problems: [
      { title: 'Ana sayfaya giden reklam', text: 'Ziyaretçi aradığı hizmeti menülerde bulmak zorunda kalır.' },
      { title: 'Yavaş açılış', text: 'Bütçe, sayfa açılmadan geri dönen tıklamalara harcanır.' },
      { title: 'Ölçülmeyen sonuç', text: 'Hangi anahtar kelimenin müşteri getirdiği bilinmez.' },
    ],
    whoFor: ['Google Ads kullanan işletmeler', 'Tek bir hizmeti öne çıkaranlar', 'Kampanya ve lansman yapan markalar'],
    deliverables: ['Reklamla uyumlu metin ve tasarım', 'Telefon, WhatsApp ve form ile iletişim', 'Dönüşüm ölçümü', 'Hız optimizasyonu', 'Farklı sürümleri test edebilme'],
    faqs: [
      { q: 'Mevcut siteme bağlı olabilir mi?', a: 'Evet. Sitenizin altında bir adres ya da ayrı bir alan adı kullanılabilir.' },
      { q: 'Reklamı da siz yönetebilir misiniz?', a: 'Evet, Google Ads yönetimi hizmetimizle birlikte yürütebiliriz.' },
    ],
    visual: { kind: 'project', slug: MOVERS },
    relatedProjects: [MOVERS, BOILER],
  },
  {
    slug: 'seo-tanitim',
    title: 'SEO ve dijital tanıtım',
    metaDesc: 'Teknik SEO, yerel SEO ve içerik çalışmasıyla Google görünürlüğü. Diyarbakır ve Türkiye geneli SEO hizmeti.',
    lead: 'Müşteriniz sizi aradığında karşısına çıkacak temeli kuralım.',
    about: 'SEO bir ayar değil, birkaç işin birlikte yürütülmesidir: hızlı ve taranabilir bir site, doğru yapılandırılmış sayfalar ve insanların gerçekten sorduğu sorulara verilen iyi cevaplar.',
    problems: [
      { title: 'Taranamayan sayfalar', text: 'Google’ın göremediği içerik, ne kadar iyi olursa olsun sıralanmaz.' },
      { title: 'Eksik yerel bilgi', text: 'Adres, telefon ve hizmet bölgesi her yerde farklı yazılmıştır.' },
      { title: 'Kimse için yazılmış içerik', text: 'Anahtar kelime tekrarı ziyaretçiye de Google’a da yaramaz.' },
    ],
    whoFor: ['Yerel hizmet işletmeleri', 'Yeni sitesini yayına alan firmalar', 'Trafiği düşen siteler'],
    deliverables: ['Teknik SEO denetimi', 'Sayfa başlıkları ve yapılandırılmış veri', 'Yerel SEO düzenlemesi', 'Hız iyileştirme', 'İçerik planı', 'Search Console kurulumu ve takibi'],
    faqs: [
      { q: 'Birinci sırayı garanti ediyor musunuz?', a: 'Hayır, bunu dürüstçe garanti edebilecek kimse yok. Yapılan işi ve etkisini Search Console verileriyle raporlarız.' },
      { q: 'Ne zaman sonuç alırım?', a: 'Rekabete ve sitenin geçmişine göre değişir; genellikle aylar içinde değerlendirilir. Hızlı sonuç gerekiyorsa Google Ads ile birlikte planlarız.' },
    ],
    visual: { kind: 'project', slug: BOILER },
    relatedProjects: [BOILER, MOVERS],
  },
  {
    slug: 'bakim-destek',
    title: 'Bakım ve teknik destek',
    metaDesc: 'Web sitesi ve yazılımlar için güvenlik güncellemesi, yedekleme, izleme ve teknik destek hizmeti.',
    lead: 'Yayına almak başlangıç. Sistemin çalışır kalması ayrı bir iştir.',
    about: 'Yazılımlar güncellenmediğinde yavaşlar ve açık verir. Düzenli bakım ile sorunları kullanıcı fark etmeden yakalar, yeni ihtiyaçları planlı biçimde ekleriz.',
    problems: [
      { title: 'Güncellenmeyen bağımlılıklar', text: 'Bilinen güvenlik açıkları aylarca açık kalır.' },
      { title: 'Denenmemiş yedekler', text: 'Yedek vardır ama geri yüklenip yüklenmediği bilinmez.' },
      { title: 'Muhatap bulamamak', text: 'Sorun çıktığında sistemi yazan kişiye ulaşılamaz.' },
    ],
    whoFor: ['Yazılımı bizim geliştirdiğimiz müşteriler', 'Geliştiricisine ulaşamayan işletmeler', 'Sürekli çalışması gereken sistemler'],
    deliverables: ['Güvenlik güncellemeleri', 'Düzenli yedekleme', 'Performans izleme', 'Hata giderme', 'Küçük geliştirmeler', 'Aylık veya yıllık plan'],
    faqs: [
      { q: 'Başkasının yaptığı siteye bakıyor musunuz?', a: 'Önce inceleriz. Altyapı uygunsa devralır, değilse nedenini ve seçeneklerinizi açıklarız.' },
      { q: 'Destek nasıl işliyor?', a: 'Talebinizi WhatsApp, telefon veya e-posta ile iletirsiniz. Kapsam ve yanıt süresi destek planınızda yazılı olur.' },
    ],
    visual: { kind: 'compare', before: ['Sorun çıkınca müdahale', 'Son yedek tarihi belirsiz', 'Eski sürümler', 'Muhatap yok'], after: ['Planlı güncelleme', 'Düzenli yedek', 'İzlenen performans', 'Belli bir iletişim kanalı'] },
    relatedProjects: [],
  },
  {
    slug: 'is-takip',
    canonical: '/hizmetler/is-takip-raporlama',
    title: 'İş takip yazılımı',
    metaDesc: 'İşletmeler için özel iş takip yazılımı: görev, personel, süreç ve raporlama tek panelde.',
    lead: 'Kim, hangi işi, ne zamana kadar yapıyor? Tek ekranda görün.',
    about: 'Küçük ekiplerde bile işler birkaç kanala dağılır. İş takip yazılımı bu dağınıklığı tek listeye indirir; herkes kendi işini, yönetici tamamını görür.',
    problems: [
      { title: 'Mesajlarda kaybolan işler', text: 'Verilen görev, sohbetin içinde yukarı kayıp gider.' },
      { title: 'Sürekli durum sormak', text: 'Yönetici her iş için ayrı ayrı bilgi toplamak zorunda kalır.' },
    ],
    whoFor: ['Servis ve montaj ekipleri', 'Ajans ve ofisler', 'Şube yöneten işletmeler'],
    deliverables: ['Görev listesi ve sorumlular', 'Durum ve tarih takibi', 'Bildirimler', 'Özet raporlar'],
    faqs: [{ q: 'Hazır bir ürün mü?', a: 'Hayır. Ekranlar ve kurallar işletmenize göre geliştirilir.' }],
    visual: { kind: 'project', slug: RAPOLA_TEACHER },
    relatedProjects: [RAPOLA, RAPOLA_TEACHER],
  },
]

const BY_SLUG = new Map(SERVICES.map(service => [service.slug, service]))
export const getService = (slug: string) => BY_SLUG.get(slug)
