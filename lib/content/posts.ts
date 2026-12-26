export type Post = {
  slug: string
  title: string
  excerpt: string
  category: string
  /** ISO date */
  date: string
  /** Paragraphs; a leading "## " marks a subheading. */
  content: string[]
}

// Newest first.
export const POSTS: Post[] = [
  {
    slug: "diyarbakirdaki-isletmeler-icin-dijital-donusum-rehberi",
    title: "Diyarbakır'daki İşletmeler İçin Dijital Dönüşüm Rehberi",
    excerpt: "Diyarbakır'da faaliyet gösteren KOBİ ve kurumsal firmalar için dijitalleşmenin yol haritası.",
    category: "Dijital Strateji",
    date: "2025-05-05",
    content: [
      "Diyarbakır'daki pek çok geleneksel işletme için dijitalleşme süreci genellikle kafa karıştırıcı olabilir. Ancak doğru adımlarla bu süreç, işletmenizin verimliliğini belirgin biçimde artırabilir.",
      "## Neden Dijitalleşme?",
      "Geleneksel yöntemlerle iş takibi yapmak, verilerin kaybolmasına ve zaman kaybına yol açar. Dijital dönüşüm; sadece bir web sitesine sahip olmak değil, iş süreçlerinizi yazılımlar aracılığıyla yönetmektir.",
      "## Adım 1: Kurumsal Dijital Kimlik",
      "İlk adım, profesyonel bir web sitesine sahip olmaktır. Müşterilerinizin size güvenmesi için dijital vitrininizin kusursuz olması gerekir.",
      "## Adım 2: Süreçlerin Otomatikleştirilmesi",
      "Tekrarlayan işleri (teklif hazırlama, müşteri takibi, stok yönetimi) özel bir yazılım veya CRM sistemi ile otomatik hale getirmek, ekibinize zaman kazandırır.",
      "## Adım 3: Veri Odaklı Reklamcılık",
      "Diyarbakır'daki hedef kitlenize ulaşmak için Google Ads ve SEO stratejilerini birleştirerek, reklam bütçenizi en verimli şekilde kullanabilirsiniz.",
      "## Sonuç",
      "Diyarbakır'da dijitalleşen firmalar, rakiplerinden çok daha hızlı büyüyor. Siz de geç kalmadan dönüşümü başlatın.",
    ],
  },
  {
    slug: "web-tasarim-fiyatlarini-belirleyen-5-kritik-faktor",
    title: "Web Tasarım Fiyatlarını Belirleyen 5 Kritik Faktör",
    excerpt: "Web tasarım maliyetlerini ve kalite farkını belirleyen detayları şeffaflıkla açıklıyoruz.",
    category: "Web Tasarım",
    date: "2025-05-03",
    content: [
      "Web tasarım sektöründe fiyat yelpazesi oldukça geniştir. İşletme sahipleri genellikle \"Neden bu kadar fark var?\" diye sorar. İşte bu farkı yaratan 5 kritik faktör:",
      "## 1. Hazır Tema vs. Özel Tasarım",
      "Hazır temalar ucuzdur ancak yavaştır ve herkesle aynı görünür. Özel tasarım ise sadece sizin markanıza özel kurgulanır ve maksimum performans verir.",
      "## 2. Teknik Altyapı ve SEO",
      "Google'da üst sıralarda çıkmanızı sağlayan teknik SEO altyapısı, sitenin fiyatını etkileyen en büyük gizli maliyettir. İyi bir altyapı, uzun vadede reklam bütçenizden tasarruf etmenizi sağlar.",
      "## 3. Güvenlik ve Hız (Core Web Vitals)",
      "Hızlı açılan ve güvenli bir site geliştirmek daha fazla mühendislik gerektirir. LCP ve CLS gibi performans metriklerinin optimize edilmesi uzmanlık ister.",
      "## 4. Yönetim Paneli Esnekliği",
      "Sitenizi kolayca güncelleyebileceğiniz, ihtiyaca göre şekillenebilen bir yönetim paneli (CMS), standart sistemlere göre daha değerlidir.",
      "## 5. Satış Sonrası Destek ve Bakım",
      "Siteniz yayına girdikten sonra teknik bir muhatap bulabilmek en büyük konfordur. Profesyonel ajanslar, bakım ve destek maliyetini tekliflerine dahil eder.",
    ],
  },
  {
    slug: "kurumsal-web-sitesi-yaptirirken-nelere-dikkat-edilmeli",
    title: "Kurumsal Web Sitesi Yaptırırken Nelere Dikkat Edilmeli?",
    excerpt: "Kurumsal web siteniz firmanızın dijital vitrinidir. Doğru tercihleri yapmak için rehber.",
    category: "Kurumsal Web Sitesi",
    date: "2025-04-15",
    content: [
      "Kurumsal web siteniz, potansiyel müşterilerinizin firmanızla tanıştığı ilk dijital noktadır. Araştırmalara göre ziyaretçilerin %75'i bir şirketin güvenilirliğini web sitesine bakarak değerlendiriyor.",
      "## Tasarım Kalitesi ve Profesyonellik",
      "Web sitenizin görsel kalitesi, firmanızın kalitesiyle özdeşleştirilir. Hazır tema kullanan bir site, rakiplerinizden sizi ayırt etmez. Özgün tasarım, güçlü tipografi ve tutarlı marka dili şarttır.",
      "## Hız ve Performans",
      "Google'ın araştırmalarına göre sayfa yükleme süresi 1 saniyeden 3 saniyeye çıktığında, ziyaretçi kayıp oranı %32 artıyor. Core Web Vitals metriklerine dikkat edilmesi zorunludur.",
      "## SEO Uyumlu Altyapı",
      "Web siteniz ne kadar güzel olursa olsun, Google'da görünmüyorsa bir değeri yoktur. Doğru heading yapısı, meta etiketler, schema markup ve teknik SEO altyapısı şart.",
      "## Mobil Uyumluluk",
      "Türkiye'de web trafiğinin %70'inden fazlası mobil cihazlardan geliyor. Sitenizin tüm ekran boyutlarında kusursuz çalışması artık zorunluluk.",
      "## Yönetim Paneli",
      "İçeriklerinizi, hizmetlerinizi ve iletişim bilgilerinizi kolayca güncelleyebilmek için bir yönetim paneli şarttır. Geliştiriciye bağımlı kalmadan sitenizi yönetebilmelisiniz.",
      "## Sonuç",
      "Kurumsal web sitesi bir harcama değil, yatırımdır. Doğru geliştirici ile doğru altyapı kurulduğunda, siteniz 7/24 satış yapan bir temsilcinize dönüşür.",
    ],
  },
  {
    slug: "ozel-yazilim-mi-hazir-sistem-mi",
    title: "Özel Yazılım mı, Hazır Sistem mi? Doğru Seçimi Yapın",
    excerpt: "WordPress, hazır CRM veya özel yazılım — hangisi işletmeniz için daha avantajlı?",
    category: "Özel Yazılım",
    date: "2025-04-08",
    content: [
      "İşletmeniz için dijital bir sistem kurmaya karar verdiniz. İlk soru şu: Hazır bir yazılım mı kullanmalısınız, yoksa özel geliştirme mi yaptırmalısınız?",
      "## Hazır Sistemlerin Avantaj ve Dezavantajları",
      "WordPress, Shopify, HubSpot gibi hazır çözümler hızlıdır ve düşük maliyetlidir. Ancak esneklikleri sınırlıdır. İşletmenizin benzersiz ihtiyaçlarına tam uymayabilir ve zamanla kısıtlayıcı hale gelebilir.",
      "## Özel Yazılımın Avantajları",
      "Özel yazılım, işletmenizin tam ihtiyacına göre tasarlanır. Gereksiz özellik yoktur, eksik özellik de yoktur. Performanslı, güvenli ve tamamen sizin kontrolünüzdedir.",
      "## Hangisi Size Uygun?",
      "Basit bir blog veya portföy için hazır sistemler yeterlidir. Ancak müşteri yönetimi, iş takibi, raporlama veya karmaşık süreçler içeren bir sisteme ihtiyacınız varsa özel yazılım tek gerçek çözümdür.",
      "## Maliyet Karşılaştırması",
      "Kısa vadede hazır sistem ucuzdur. Ancak uzun vadede özelleştirme maliyetleri, lisans ücretleri ve verimlilik kaybı hesaplandığında özel yazılım çok daha ekonomik çıkabilir.",
    ],
  },
  {
    slug: "google-ads-icin-donusum-odakli-site-nasil-hazirlanir",
    title: "Google Ads İçin Dönüşüm Odaklı Site Nasıl Hazırlanır?",
    excerpt: "Reklam harcamanız yüksek ama dönüşüm düşük mü? Sorun çoğu zaman reklamda değil, açılış sayfasındadır.",
    category: "Google Ads Landing Page",
    date: "2025-04-01",
    content: [
      "Google Ads size ziyaretçi getirir; ziyaretçiyi müşteriye çeviren ise açılış sayfasıdır. Bütçeyi artırmadan önce, tıklayan kişinin karşısına ne çıktığına bakmak gerekir.",
      "## Reklam ile sayfa aynı şeyi söylemeli",
      "“Diyarbakır kombi servisi” reklamına tıklayan biri, sayfanın ilk ekranında kombi servisini görmek ister. Genel bir ana sayfaya düşerse aradığını menülerde bulmak zorunda kalır ve çoğu zaman geri döner. Her reklam grubunu, o konuyu anlatan sayfaya yönlendirin.",
      "## Tek sayfa, tek hedef",
      "Ziyaretçiden ne istediğinize karar verin: arama, WhatsApp mesajı ya da form. Birini öne çıkarın, diğerlerini destekleyici tutun. Aynı ağırlıkta beş buton, karar vermeyi zorlaştırır.",
      "## İlk ekranda dört bilgi",
      "Ne sunduğunuz, nerede hizmet verdiğiniz, neden güvenilir olduğunuz ve nasıl ulaşılacağı. Bunlar kaydırmadan görünmeli. Uzun şirket tanıtımı sonraya kalabilir.",
      "## Hız reklam bütçesidir",
      "Reklam trafiğinin büyük bölümü telefondan ve mobil bağlantıyla gelir. Ağır görseller ve gereksiz eklentiler, parasını ödediğiniz tıklamanın sayfa açılmadan kaybolmasına yol açar.",
      "## Formu kısaltın",
      "İlk temas için ad, telefon ve kısa bir not çoğu zaman yeterlidir. Diğer bilgileri görüşmede alabilirsiniz.",
      "## Ölçmeden karar vermeyin",
      "Telefon tıklamalarını, WhatsApp geçişlerini ve form gönderimlerini Google Ads’te dönüşüm olarak tanımlayın. Böylece hangi anahtar kelimenin yalnızca tıklama, hangisinin müşteri getirdiğini görür, bütçeyi buna göre dağıtırsınız.",
      "## Yayına almadan önce",
      "Sayfayı kendi telefonunuzdan mobil bağlantıyla açın, numaraya dokunun, formu doldurun. Reklamı başlatmadan önce bütün yolu bir kez müşteri gibi yürümek, en ucuz testtir.",
    ],
  },
  {
    slug: "kucuk-isletmeler-icin-profesyonel-web-sitesi-neden-onemlidir",
    title: "Küçük İşletmeler İçin Profesyonel Web Sitesi Neden Önemlidir?",
    excerpt: "Sosyal medya hesabı yeterli mi? Küçük bir işletmenin web sitesinden ne beklemesi gerektiğini anlatıyoruz.",
    category: "İşletmeler için Dijital Çözümler",
    date: "2025-03-22",
    content: [
      "Birçok küçük işletme Instagram hesabı ve Google Haritalar kaydıyla başlar. Bu iyi bir başlangıçtır. Web sitesi bunların yerine geçmez; onların cevaplayamadığı soruları cevaplar.",
      "## Adres size ait olur",
      "Sosyal medyada kurallar platforma aittir. Hesabınız kapanabilir, gönderileriniz daha az kişiye gösterilebilir. Kendi alan adınızdaki site ise sizin kontrolünüzdedir.",
      "## Arayan sizi bulur",
      "Sosyal medya, sizi takip edenlere ulaşır. Google’da “yakınımda nakliye” yazan kişi ise sizi henüz tanımıyordur ve o an hizmete ihtiyacı vardır. Hizmetlerinizi açıkça anlatan sayfalar bu aramalarda görünmenizi sağlar.",
      "## Aynı soruları tekrar yanıtlamazsınız",
      "Hizmet bölgeniz, çalışma saatleriniz, nasıl çalıştığınız ve sık sorulan sorular sitede durduğunda, arayan kişi zaten hazırlıklı arar.",
      "## Az sayfa yeterlidir",
      "Küçük bir işletme için ana sayfa, hizmetler, hakkımızda ve iletişim çoğu zaman yeter. Önemli olan sayfa sayısı değil; telefonda hızlı açılması, gerçek fotoğraflar içermesi ve iletişimin kolay olmasıdır.",
      "## Ne zaman beklemelisiniz?",
      "Hizmetiniz ya da adınız hâlâ değişiyorsa acele etmeyin. Önce ne sattığınızı netleştirin; site bunu anlatmanın aracıdır.",
    ],
  },
  {
    slug: "yonetim-panelli-site-isletmelere-ne-kazandirir",
    title: "Yönetim Panelli Site İşletmelere Ne Kazandırır?",
    excerpt: "Müşteri bilgilerini Excel’de tutmaktan, form yanıtlarını e-postada aramaktan bıktınız mı? Yönetim paneli bu sorunu çözer.",
    category: "Özel Yazılım",
    date: "2025-03-15",
    content: [
      "Yönetim paneli, sitenizin ziyaretçilerin görmediği tarafıdır. İçeriği buradan günceller, gelen başvuruları buradan takip edersiniz.",
      "## Güncellemek için kimseyi beklemezsiniz",
      "Telefon numarası, fiyat, yeni proje ya da duyuru. Bunları geliştiriciye göndermek yerine birkaç dakikada kendiniz değiştirirsiniz.",
      "## Başvurular tek listede toplanır",
      "Form yanıtları e-posta kutusuna dağılmak yerine panelde birikir. Kime dönüldüğü, kimin beklediği görünür. Bu, küçük ekiplerde bile gözden kaçan müşteriyi azaltır.",
      "## Yetkileri ayırırsınız",
      "İçerik giren kişi müşteri verisini görmek zorunda değildir. Roller tanımlayarak herkese yalnızca işini yapacağı kadar yetki verirsiniz.",
      "## Her site için gerekli mi?",
      "Hayır. Yılda bir kez değişen üç sayfalık bir tanıtım sitesi panelsiz de yaşayabilir. İçeriğiniz sık değişiyorsa, form topluyorsanız ya da birden fazla kişi siteyle ilgileniyorsa panel masrafını hızla karşılar.",
      "## İyi bir panelde ne aranır?",
      "Sade ekranlar, telefondan kullanılabilme, silinen kaydı geri alma ya da en azından uyarı, güçlü parola ve düzenli yedek. Yüz özellikten çok, her gün kullanacağınız beş ekranın rahat olması önemlidir.",
    ],
  },
  {
    slug: "dogru-web-tasarim-ajansi-nasil-secilir",
    title: "Doğru Web Tasarım Ajansı Nasıl Seçilir?",
    excerpt: "Teklifleri karşılaştırırken yalnızca fiyata bakmayın. Görüşmede sorabileceğiniz somut soruları derledik.",
    category: "Dijital Strateji",
    date: "2025-03-08",
    content: [
      "Web sitesi tekliflerini karşılaştırmak zordur, çünkü çoğu aynı kelimeleri kullanır. Aşağıdaki sorular farkı görünür hale getirir. Bize de sorabilirsiniz.",
      "## Yaptığınız işleri canlı görebilir miyim?",
      "Ekran görüntüsü yerine çalışan siteyi isteyin. Telefonunuzdan açın: hızlı mı, okunuyor mu, iletişim kolay mı?",
      "## Teklif neleri kapsıyor?",
      "Sayfa sayısı, metinleri kimin yazacağı, revizyon hakkı, alan adı ve sunucu ücreti, teslim tarihi yazılı olmalı. Yazılı olmayan her madde sonradan tartışma konusudur.",
      "## İş bitince neler bana ait olacak?",
      "Alan adı sizin adınıza kayıtlı olmalı. Site dosyalarına, yönetim paneline ve analiz hesaplarına erişiminiz bulunmalı. Bu konuda net cevap alamıyorsanız dikkatli olun.",
      "## Yayından sonra ne olacak?",
      "Güncelleme, yedekleme ve sorun çıktığında kime, nasıl ulaşacağınız baştan belli olmalı.",
      "## Yerel mi, uzaktan mı?",
      "Aynı şehirde olmak yüz yüze görüşmeyi ve yerel pazarı tanımayı kolaylaştırır. Uzaktan çalışmak seçenek sayısını artırır. Belirleyici olan mesafe değil, iletişimin düzenli olmasıdır.",
      "## Kaçınmanız gereken işaretler",
      "Google’da birinci sıra garantisi, ihtiyacınızı sormadan verilen fiyat ve “hemen bugün karar verin” baskısı. İyi bir ekip önce soru sorar.",
    ],
  },
]

export const getPost = (slug: string) => POSTS.find(post => post.slug === slug)

const DATE = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
export const formatDate = (iso: string) => DATE.format(new Date(iso))

/** Counted from the text at 200 words per minute. */
export function readingMinutes(post: Post) {
  return Math.max(1, Math.round(post.content.join(' ').split(/\s+/).length / 200))
}

export type CardPost = Omit<Post, 'content'> & { dateLabel: string; minutes: number }
/** Only what a card shows, so article texts are not sent to the browser. */
export const toCard = ({ content, ...post }: Post): CardPost => ({ ...post, dateLabel: formatDate(post.date), minutes: readingMinutes({ ...post, content }) })
