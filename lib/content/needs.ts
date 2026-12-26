// The homepage sentence: "[object] [verb] istiyorum." Each need shows how the
// work would flow, and travels to the contact form as its subject.
export type Need = {
  key: string
  /** Name in the list, in the contact form and in the message we receive. */
  label: string
  /** The need as the object of the sentence. */
  object: string
  verb: string
  text: string
  /** Photograph (lib/scenes tile) and its caption. */
  flow: [string, string][]
  service: { href: string; label: string }
  /** Address of a published project of the same kind. */
  project?: string
}

const RAPOLA = 'rapola-aday-takip-egitim-yonetim-platformu'

export const NEEDS: Need[] = [
  { key: 'teklif', label: 'Teklif hazırlama', object: 'Teklif hazırlamayı', verb: 'otomatikleştirmek', text: 'Talep geldiğinde teklif hazır olur. Siz yalnızca onaylarsınız.', flow: [['talep', 'Gelen talep'], ['teklif', 'Otomatik teklif'], ['onay', 'Onay'], ['gonderim', 'Müşteriye gönderim']], service: { href: '/hizmetler/otomasyon', label: 'İş süreçleri otomasyonu' } },
  { key: 'musteri', label: 'Müşteri takibi', object: 'Müşteri takibini', verb: 'kolaylaştırmak', text: 'Her müşterinin geçmişi tek kartta durur. Arama günü gelince hatırlatılır.', flow: [['musteri', 'Müşteri kartı'], ['takvim', 'Görüşme günü'], ['hatirlatma', 'Hatırlatma'], ['rapor', 'Aylık sonuç']], service: { href: '/hizmetler/crm-erp', label: 'CRM ve ERP' }, project: RAPOLA },
  { key: 'personel', label: 'Personel yönetimi', object: 'Personel yönetimini', verb: 'tek yerden yürütmek', text: 'Kim, hangi gün, hangi işte: planı siz yaparsınız, ekip telefonunda görür.', flow: [['liste', 'Yapılacaklar'], ['takvim', 'Çalışma planı'], ['gorev', 'Kişinin günü'], ['rapor', 'Aylık rapor']], service: { href: '/is-takip-sistemi', label: 'İş takip sistemi' }, project: 'rapola-ogretmen-paneli' },
  { key: 'egitim', label: 'Eğitim yönetimi', object: 'Eğitim yönetimini', verb: 'dijitale taşımak', text: 'Ders programı, yoklama ve sınav aynı sistemde ilerler.', flow: [['takvim', 'Ders programı'], ['yoklama', 'Yoklama'], ['gorev', 'Öğrencinin günü'], ['rapor', 'Gelişim raporu']], service: { href: '/hizmetler/egitim-yonetim', label: 'Eğitim yönetim sistemi' }, project: 'eduplatform-online-e-itim-ve-renci-y-netim-sistemi' },
  { key: 'finans', label: 'Finans ve raporlama', object: 'Finans raporlarını', verb: 'hazır görmek', text: 'Fiş okunur, kayda geçer. Ay sonu raporu kendiliğinden çıkar.', flow: [['fis', 'Fişler'], ['tarama', 'Okuma'], ['fatura', 'Kayıt'], ['rapor', 'Aylık rapor']], service: { href: '/hizmetler/is-takip-raporlama', label: 'Raporlama' }, project: RAPOLA },
  { key: 'evrak', label: 'Evrak işlemleri', object: 'Evrak işlerini', verb: 'azaltmak', text: 'Belge bir kez okunur, doğru klasöre girer ve arandığında bulunur.', flow: [['sozlesme', 'Gelen belge'], ['tarama', 'Okuma'], ['dosya', 'Doğru klasör'], ['tamam', 'Kayıt tamam']], service: { href: '/hizmetler/otomasyon', label: 'İş süreçleri otomasyonu' }, project: 'fileforge-pdf-converter-platformu' },
  { key: 'eposta', label: 'E-posta yönetimi', object: 'E-posta trafiğini', verb: 'düzene sokmak', text: 'Gelen posta konusuna göre ayrılır, yanıt taslağı onayınıza gelir.', flow: [['eposta', 'Gelen kutusu'], ['liste', 'Konuya göre ayırma'], ['onay', 'Yanıt onayı'], ['gonderim', 'Gönderim']], service: { href: '/hizmetler/yapay-zeka', label: 'Yapay zekâ ve ajanlar' } },
  { key: 'yapay-zeka', label: 'Yapay zekâ destekli operasyonlar', object: 'Operasyonu', verb: 'yapay zekâyla hızlandırmak', text: 'Ajan soruyu yanıtlar, işi açar ve hazırlar. Son karar sizde kalır.', flow: [['sohbet', 'Müşteri sorusu'], ['gorev', 'Açılan iş'], ['onay', 'Sizin onayınız'], ['tamam', 'Tamamlandı']], service: { href: '/hizmetler/yapay-zeka', label: 'Yapay zekâ ve ajanlar' }, project: RAPOLA },
  { key: 'web', label: 'Web sitesi ve dijital satış', object: 'Web sitemi', verb: 'satış kanalına dönüştürmek', text: 'Arayan sizi bulur, sitede güvenir ve talebini tek ekrandan gönderir.', flow: [['arama', 'Arama'], ['site', 'Web siteniz'], ['form', 'Talep formu'], ['musteri', 'Yeni müşteri']], service: { href: '/kurumsal-web-tasarim', label: 'Web tasarım ve geliştirme' }, project: 'ferhat-cimen-nakliye-web-sitesi' },
  { key: 'veri', label: 'Sistemler arası veri aktarımı', object: 'Veri aktarımını', verb: 'sistemlere bırakmak', text: 'Bilgi bir kez girilir, bağlı programlara kendiliğinden geçer.', flow: [['form', 'Tek giriş'], ['panel', 'Ana sistem'], ['fatura', 'Muhasebe'], ['rapor', 'Ortak rapor']], service: { href: '/hizmetler/api-entegrasyon', label: 'API ve sistem entegrasyonları' }, project: 'video-yonetim-sistemi-zoom-kayit' },
]
