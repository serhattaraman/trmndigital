#!/bin/sh
# final quality; existing files are skipped so it can resume
P="rapola bestjobs eduplatform rapola-egitim fileforge nakliye firat-efe sedat-fitness toplu-sifre video-yonetim"
go(){ o="$1"; shift; for j in "$@"; do f="fin/$(echo $j | tr ':' '-').png"; [ -f "$f" ] || sh r.sh "$o" $j; done; }
for t in dark light; do go '{"width":2720,"spp":200,"tiles":3,"dir":"fin"}' hero:$t; go '{"width":1200,"spp":200,"dir":"fin"}' hero-mobil:$t; done
T=$(node -e "const s=require('fs').readFileSync('services.js','utf8');const b=s.slice(s.indexOf('const F = {'),s.indexOf('export const TILES'));console.log([...b.matchAll(/(?:^|[ ,{])([a-z]+): (?:async )?\(?a/g)].map(m=>m[1]).join(' '))")
for t in dark light; do for p in $P; do go '{"width":2080,"spp":170,"tiles":3,"dir":"fin"}' $p-once:$t $p-sonra:$t; done; done
for t in dark light; do for h in h-ozel-yazilim h-yapay-zeka h-otomasyon h-web h-api h-ads-seo; do go '{"width":1600,"spp":170,"dir":"fin"}' $h:$t; done; go '{"width":2080,"spp":170,"tiles":3,"dir":"fin"}' masa:$t; go '{"width":1200,"spp":170,"dir":"fin"}' iletisim:$t; done
for t in dark light; do for x in $T; do go '{"width":640,"spp":150,"dir":"fin"}' t-$x:$t; done; done
for t in dark light; do for p in $P; do go '{"width":960,"spp":170,"dir":"fin"}' $p-once-mobil:$t $p-sonra-mobil:$t; done; done
echo ALL DONE
