# TRMN Digital — tasarım sistemi

Kaynak: `konsept-ekranlari/tasarımdili` içindeki onaylı dört referans. Bir karar ikisi arasında kalırsa referans kazanır.

**Fikir.** Site tek bir çalışma masasıdır. Koyu tema masanın akşamı, açık tema gündüzüdür. İş kâğıtta başlar, ekranda biter; kırmızı çizgi ikisini bağlar.

## Renk (`app/globals.css`)

| Rol | Koyu | Açık |
|---|---|---|
| Zemin | `#09090B` | `#F7F7F5` |
| İkinci zemin | `#111318` | `#EFEEEA` |
| Yüzey | `#18191D` | `#FFFFFF` |
| Metin / ikincil | `#FFFFFF` / `#A1A1AA` | `#171719` / `#5A5B62` |
| Marka kırmızısı | `#E52B32` | `#E52B32` |
| Kırmızı küçük metin | `#FF5A60` | `#C81020` |

Kırmızı yalnızca ana düğme, etkin durum, çizgi ve bağlantı vurgusunda kullanılır. Düğme dolgusu `#E3282F`: `#E52B32` üzerinde beyaz metnin karşıtlığı 4,45:1 kalıyor, bu ton 4,55:1 veriyor. Göz farkı görmez.

## Yazı

Geist (OFL, yerel WOFF2, 400–700). Manrope, Inter, Instrument Sans, Hanken Grotesk ve Schibsted Grotesk ile aynı başlıkta karşılaştırıldı; referanstaki harflere en yakını ve Türkçe işaretleri en temiz olan seçildi.

`--font` içinde Türkçe harf dosyası **önce** gelmeli. next/font diğer aileye Arial yedeği ekler; sıra değişirse ğ, ş ve İ Arial’den gelir.

Ana başlıkta nokta yok. Bölüm başlığının üstüne küçük etiket konmaz.

## Bileşenler

| Bileşen | Görev |
|---|---|
| `home/Hero` + `HeroLine` | Sahne fotoğraf, çizgi SVG. Kalem çizgisi kâğıtta başlar, yırtıktan sonra kırmızıya döner. Bir kez oynar. |
| `home/SolutionPicker` | “… istiyorum” cümlesi, dört karelik iş akışı. Seçim `/iletisim?ihtiyac=…` ile forma gider. İçerik: `lib/content/needs.ts` |
| `site/ProjectShowcase` + `BeforeAfter` | Önce/sonra. Fare, dokunma, ok tuşları ve “Önce / Sonra” düğmeleri aynı işi yapar. Dikey kaydırma engellenmez. |
| `home/ServiceShowcase` | Masaüstünde liste görseli seçer, telefonda sırayla akar. |
| `site/ThemedImage` | Bir sahnenin iki tema ve iki ekran sürümü. Gizli tema indirilmez. |

## Hareket

Yalnızca `transform`, `opacity`, `clip-path` ve çizgi. Sürekli çalışan animasyon yok. Fareyle derinlik en çok 7 piksel; dokunmatikte ve azaltılmış harekette kapalı. `transition: all` kullanılmaz.

## Kullanılmayanlar

Cam yüzey, neon, mor-mavi geçiş, rozet, emoji, sahte istatistik, sahte terminal, stok fotoğraf.
