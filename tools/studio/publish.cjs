// node publish.cjs [target folder]
// fin/*.png → AVIF at every width in lib/scenes.ts, plus one WebP. Missing finals fall back to previews.
const sharp=require('sharp'),fs=require('fs');sharp.concurrency(2)
const out=process.argv[2]||'../../public/gorsel'
const spec=n=>/^hero-mobil/.test(n)?[1069/1200,[640,828,1200]]:/^hero/.test(n)?[.5,[1280,1920,2720]]:/^h-/.test(n)?[1067/1600,[640,1080,1600]]:/^t-/.test(n)?[717/640,[400,640]]:/^masa/.test(n)?[945/2080,[828,1280,2080]]:/^iletisim/.test(n)?[1143/1200,[640,1200]]:/-mobil-/.test(n)?[1021/960,[640,960]]:[942/2080,[828,1280,2080]]
const P='rapola bestjobs eduplatform rapola-egitim fileforge nakliye firat-efe sedat-fitness toplu-sifre video-yonetim'.split(' ')
const T='talep teklif onay gonderim tamam hatirlatma sohbet form tarama gorev arama musteri takvim liste rapor fis fatura eposta sozlesme yoklama dosya panel site'.split(' ')
const names=['hero','hero-mobil','masa','iletisim',...'ozel-yazilim yapay-zeka otomasyon web api ads-seo'.split(' ').map(x=>'h-'+x),...T.map(x=>'t-'+x),...P.flatMap(p=>[p+'-once',p+'-sonra',p+'-once-mobil',p+'-sonra-mobil'])]
const mt=f=>fs.existsSync(f)?fs.statSync(f).mtimeMs:0
;(async()=>{let fin=0,low=0,none=[],bytes=0;const jobs=names.flatMap(n=>['dark','light'].map(t=>`${n}-${t}`));const work=async()=>{for(let f;(f=jobs.shift());){const a=`fin/${f}.png`,b=`out/${f}.png`;const final=mt(a)>0,src=final?a:mt(b)?b:null;if(!src){none.push(f);continue}final?fin++:low++
 const [ratio,widths]=spec(f+'-');for(const w of widths){const dst=`${out}/${f}-${w}.avif`;if(mt(dst)<mt(src))await sharp(src).resize(w,Math.round(w*ratio),{fit:'fill'}).avif({quality:final?58:40,effort:final?5:2}).toFile(dst);bytes+=fs.statSync(dst).size}
 const w=widths.at(-1),dst=`${out}/${f}.webp`;if(mt(dst)<mt(src))await sharp(src).resize(w,Math.round(w*ratio),{fit:'fill'}).webp({quality:78}).toFile(dst);bytes+=fs.statSync(dst).size}};await Promise.all([1,2,3].map(work));console.log({fin,low,none:none.length,MB:(bytes/1e6).toFixed(1)})})()
