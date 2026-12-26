import * as K from './kit.js'
import { camera } from './scenes.js'
import * as P from './props.js'
const { THREE } = K
const S = {
  'h-ozel-yazilim': [1.5, 36, async (a, d) => { a(await P.tabletAt('s-rapola', 5.4, .6, -5, { w: 22, h: 15, ax: 0, dark: d })); for (const [n, x, y, r] of [['k-grafik', -12, 6.4, 5], ['k-liste', -12.6, -.6, -3], ['k-form', -11.6, -7.6, 4]]) a(await P.card(n, x, y, r, .02, .92)); a(P.pencilAt(-3.6, -9.8, 9, 0, 13)) }],
  'h-yapay-zeka': [1.5, 36, async (a, d) => { a(await P.doc('a-fatura', -9.2, 1, 5, .02, { s: 1.35, seed: 3 }), await P.doc('a-fis', -15.2, -4, -8, .02, { seed: 5 }), await P.doc('a-sozlesme', 9.8, 1.4, -6, .02, { s: 1.3, seed: 6 }), await P.phoneAt('p-tarama', .4, -.6, -3, { s: 1.22, dark: d, z: .3 }), await P.doc('a-fis', 15.6, -5.6, 12, .1, { seed: 9 })) }],
  'h-otomasyon': [1.5, 36, async (a, d) => { a(P.cord([[-24, 9], [-17, 7.4], [-11.5, 5.6], [-7, 2.6], [-3.4, -1.6], [.6, -2.4], [4.4, .4], [8.6, 3.4], [13, 1.6], [16.8, -4.6], [24, -7]], .17), await P.doc('a-talep', -12, 5.8, 5, .42, { s: 1, seed: 2 }), await P.doc('a-teklif', -3.8, -2, -4, .42, { s: .98, seed: 4 }), await P.doc('a-onay', 5.6, 2.2, 5, .42, { s: .98, seed: 5 }), await P.phoneAt('p-gonderildi', 13.8, -2, -5, { s: .86, dark: d, z: .42 })) }],
  'h-web': [1.5, 36, async (a, d) => { a(await P.doc('tipografi', -11.4, .6, 5, .02, { seed: 3, s: 1.05 }), await P.tabletAt('s-bestjobs', 5.8, 1.4, -4, { w: 21.6, h: 14.6, dark: d }), await P.phoneAt('p-form', -2.2, -4.6, 6, { s: .78, dark: d, z: .62 }), P.pencilAt(6, -9.4, 5, 0, 12)) }],
  'h-api': [1.5, 36, async (a, d) => { a(await P.phoneAt('p-gorev', -11.6, 1.4, 6, { s: 1.02, dark: d }), await P.tabletAt('s-rapola', 7.4, 2.2, -3, { w: 19, h: 13, ax: 0, dark: d }), P.plug(-10.6, -8.6, 96, '#1a1a1c'), P.plug(-3.9, .1, -3), P.cord([[-10.4, -10.4, .32], [-9.9, -11, .3], [-7.6, -11.2], [-4.6, -9], [-5.4, -4.4], [-7, -1.4], [-6.6, .1, .28], [-5.6, .14, .32]], .24)) }],
  'h-ads-seo': [1.5, 36, async (a, d) => { a(await P.doc('a-rapor', -4.6, .4, 4, .02, { s: 1.75, seed: 4, lift: .2 }), await P.phoneAt('p-arama', 12.6, .6, -6, { s: 1.12, dark: d }), P.loupe(1.2, 2.2, 34, .1, 3.9)) }],
  masa: [2.2, 50, async (a, d) => { a(await P.tabletAt('s-rapola', 11, .8, -4, { w: 21, h: 14.4, ax: 0, dark: d }), await P.pad('not-proje', -9.4, -.4, 5), P.pencilAt(-1.6, 5.6, -80, 0, 12.4), P.cup(-19.4, 4.6, d)); for (const [n, x, y, r] of [['k-akis', -19, -6.6, -6]]) a(await P.card(n, x, y, r, .02, .95)) }],
  iletisim: [1.05, 29, async (a, d) => { a(await P.doc('proje-notu', -1.6, -.6, 4, .02, { seed: 3, s: 1.06 }), P.clipAt(-2.2, 8.4, 4, .4, 1.15), P.pencilAt(8.6, 6, -76, 0, 13)) }],
}
export const SERVICES = Object.keys(S)
export const service = name => async (scene, theme) => { const [aspect, w, f] = S[name], dark = theme === 'dark', g = new THREE.Group(); scene.add(K.desk(theme)); P.lights(scene, theme, -1); await f((...o) => g.add(...o), dark); scene.add(g); return { camera: camera({ w, aspect }), aspect, exposure: 1 } }
// ---- flow tiles: one texture period wide, so they join without a seam
const F = {
  talep: a => P.doc('a-talep', 0, .2, -3, .34, { seed: 2 }).then(a), teklif: a => P.doc('a-teklif', 0, 0, 3, .34, { seed: 3 }).then(a), onay: a => P.doc('a-onay', 0, 0, -3, .34, { seed: 4 }).then(a),
  gonderim: (a, d) => P.phoneAt('p-gonderildi', 0, 0, 4, { s: .8, dark: d, z: .34 }).then(a), tamam: (a, d) => P.phoneAt('p-onaylandi', 0, 0, 4, { s: .8, dark: d, z: .34 }).then(a), hatirlatma: (a, d) => P.phoneAt('p-hatirlat', 0, 0, -4, { s: .8, dark: d, z: .34 }).then(a),
  sohbet: (a, d) => P.phoneAt('p-sohbet', 0, 0, -3, { s: .8, dark: d, z: .34 }).then(a), form: (a, d) => P.phoneAt('p-form', 0, 0, 4, { s: .8, dark: d, z: .34 }).then(a), tarama: (a, d) => P.phoneAt('p-tarama', 0, 0, 3, { s: .8, dark: d, z: .34 }).then(a), gorev: (a, d) => P.phoneAt('p-gorev', 0, 0, -4, { s: .8, dark: d, z: .34 }).then(a), arama: (a, d) => P.phoneAt('p-arama', 0, 0, 4, { s: .8, dark: d, z: .34 }).then(a),
  musteri: a => P.card('a-musteri', 0, .2, -4, .34, .94).then(a), takvim: a => P.doc('a-takvim', 0, 0, 4, .34, { seed: 5 }).then(a), liste: a => P.doc('a-liste', 0, 0, -3, .34, { seed: 6 }).then(a), rapor: a => P.doc('a-rapor', 0, 0, 3, .34, { seed: 7, s: .84 }).then(a),
  fis: async a => { a(await P.doc('a-fis', -1.7, .3, 8, .34, { seed: 8, s: .92 }), await P.doc('a-fis', 1.7, -.3, -6, .46, { seed: 9, s: .92 })) }, fatura: a => P.doc('a-fatura', 0, 0, 3, .34, { seed: 10 }).then(a), eposta: a => P.card('a-eposta', 0, 0, -4, .34, .9).then(a), sozlesme: a => P.doc('a-sozlesme', 0, 0, -4, .34, { seed: 11 }).then(a), yoklama: a => P.doc('a-kitap', 0, 0, 3, .34, { seed: 12 }).then(a),
  dosya: async a => { a(P.folderAt(0, 0, -4, .34, { w: 9, h: 11, tab: true, tabW: 3.6, tabX: -1.6 })) }, panel: (a, d) => P.tabletAt('s-rapola', 0, 0, 3, { w: 10.4, h: 7.6, bezel: .42, ax: 0, dark: d, z: .34 }).then(a), site: (a, d) => P.tabletAt('s-nakliye', 0, 0, -3, { w: 10.4, h: 7.6, bezel: .42, ax: .2, dark: d, z: .34 }).then(a),
}
export const TILES = Object.keys(F)
export const tile = name => async (scene, theme) => {
  const dark = theme === 'dark', g = new THREE.Group(); const k = K.desk(theme); scene.add(k)
  if (dark) { scene.environment = K.env('#cfd6e2', '#6f6a68', .16); scene.add(K.rect('#fff4ea', 205, 180, 180, [-300, 680, 840])) } else { scene.environment = K.env('#f6f8fc', '#f4f0ea', .85); scene.add(K.rect('#fff6ea', 330, 110, 110, [-400, 640, 760])) }
  scene.background = new THREE.Color('#000'); g.add(P.cord([[-20, 0], [-12.5, 0], [-9, .5], [-6.25, 0], [-3, -.45], [0, 0], [3.2, .5], [6.25, 0], [9, -.45], [12.5, 0], [20, 0]], .16)); await F[name]((...o) => g.add(...o), dark); scene.add(g)
  const aspect = 12.5 / 14, c = camera({ w: 12.5, aspect, dist: 560, tilt: 0 }); c.near = 50; c.far = 1500; return { camera: c, aspect, exposure: 1 }
}
