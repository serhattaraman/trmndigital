# Görsel stüdyosu

`public/gorsel` içindeki fotoğraflar burada üretilir. Site bu klasördeki hiçbir kodu yüklemez; three.js ziyaretçiye gitmez.

Sahneler gerçek ölçülü nesnelerden (kâğıt, klips, kalem, tablet) kurulur ve ışın izlemeyle (path tracing) ekran kartında hesaplanır. Kâğıtlar HTML’den (`docs.cjs`), ekranlar gerçek proje görüntülerinden (`tex/s-*.png`, kişisel veriler maskelenmiş) gelir.

```sh
cd tools/studio
npm install
mkdir -p out fin
node daemon.cjs &            # 127.0.0.1:4777, tarayıcıyı ve derlenmiş shader’ları açık tutar
node docs.cjs                # kâğıtları üretir
sh r.sh '{"width":800,"spp":40}' hero:dark rapola-once:light   # hızlı önizleme → out/
sh queue.sh                  # bütün görseller, son kalite → fin/ (kaldığı yerden sürer)
node publish.cjs             # fin/ → public/gorsel (AVIF + WebP)
curl http://127.0.0.1:4777/quit
```

| Dosya | İçerik |
|---|---|
| `hero.js` | Ana sayfa sahnesi. `fin/hero-*.json` çizginin piksel koordinatlarını verir; bunlar `components/home/HeroLine.tsx` içindedir. |
| `projects.js` | On projenin önce / sonra sahneleri, masaüstü ve telefon |
| `services.js` | Hizmet sahneleri, çalışma masası, proje notları ve iş akışı karoları |
| `props.js`, `kit.js` | Nesneler, malzemeler, ışık |

Yeni proje eklemek: `projects.js` içine sahneyi, `lib/scenes.ts` içine adresini yazın. Sahnesi olmayan proje, sitede kendi ekran görüntüsüyle gösterilir.
