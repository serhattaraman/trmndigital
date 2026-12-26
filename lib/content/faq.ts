import type { Question } from '@/components/site/Blocks'

export const FAQ: { title: string; items: Question[] }[] = [
  {
    title: 'Genel',
    items: [
      { q: 'Web sitesi ne kadar sürede teslim edilir?', a: 'Kapsama göre değişir. Kurumsal tanıtım siteleri genellikle 2–4 haftada tamamlanır. Yönetim paneli, CRM veya daha karmaşık sistemler 6–16 hafta sürebilir. Başlangıçta ayrıntılı bir zaman planı hazırlar, her hafta ilerleme raporu paylaşırız.' },
      { q: 'Özel yazılım ile hazır site (WordPress vb.) arasındaki fark nedir?', a: 'Hazır temalar ve içerik sistemleri herkes için tasarlanmıştır; basit ihtiyaçlarda yeterlidir ama özelleştirmek zordur. Özel yazılım yalnızca sizin süreç ve verilerinize göre geliştirilir; gereksiz parça taşımaz ve sizinle birlikte büyür.' },
      { q: 'Fiyatlandırma nasıl belirleniyor?', a: 'Proje kapsamı, karmaşıklığı, kullanılacak teknolojiler ve teslim süresi fiyatı belirler. Görüşmenin ardından yazılı teklifte net fiyat sunarız.' },
      { q: 'Yüz yüze görüşmek gerekiyor mu?', a: 'Hayır. Bütün süreç uzaktan yürütülebilir: görüntülü görüşme, e-posta, WhatsApp ve paylaşılan proje takibi. Türkiye’nin her yerinden çalışabiliriz.' },
    ],
  },
  {
    title: 'Teknik',
    items: [
      { q: 'Site telefonda düzgün çalışır mı?', a: 'Evet. Bütün ekranları telefon, tablet ve masaüstü için ayrı ayrı düşünür, Google’ın hız ölçütlerini (Core Web Vitals) takip ederiz.' },
      { q: 'SEO uyumlu altyapı sağlanıyor mu?', a: 'Evet. Doğru başlık yapısı, meta etiketler, yapılandırılmış veri, hız, sitemap ve robots.txt her projede yer alır. Yerel SEO için gerekli yapıyı da kurarız.' },
      { q: 'Yönetim paneli eklenebilir mi?', a: 'Evet. Geliştirdiğimiz sistemlerin çoğunda panel bulunur: içerik, kullanıcı, form yanıtları ve raporlar. Teknik bilgi gerektirmez.' },
      { q: 'Sonradan yeni özellik eklenebilir mi?', a: 'Evet. Sistemleri modüler kurduğumuz için projeniz işletmenizle birlikte büyüyebilir.' },
      { q: 'Google Analytics ve Meta Pixel kurulumu yapılıyor mu?', a: 'Evet. GA4, Google Ads dönüşüm kodu, Meta Pixel ve benzeri araçları kurup kampanyalarınızı ölçülebilir hale getiririz.' },
    ],
  },
  {
    title: 'Süreç ve destek',
    items: [
      { q: 'Google Ads için özel açılış sayfası yapılıyor mu?', a: 'Evet. Hızlı açılan, tek hedefe odaklı ve ölçülebilir açılış sayfaları hazırlıyoruz.' },
      { q: 'Bakım ve güncelleme desteği var mı?', a: 'Evet. Güvenlik güncellemesi, izleme, yedekleme, hata giderme ve yeni özellik için aylık veya yıllık destek planları sunuyoruz.' },
      { q: 'Kurumsal firmalara özel çözüm üretiyor musunuz?', a: 'Evet. Rol tabanlı yetkilendirme, çok kullanıcılı yönetim, entegrasyon ve raporlama içeren sistemler geliştiriyoruz.' },
      { q: 'Proje bittiğinde elimde ne oluyor?', a: 'Eğitim, kullanım kılavuzu ve bütün erişim bilgileri. Sistemi bize bağlı kalmadan yönetebilmenizi isteriz.' },
    ],
  },
]
