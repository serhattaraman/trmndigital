import * as K from './kit.js'
import { camera } from './scenes.js'
import * as P from './props.js'
const { THREE } = K
// Each entry: main (left on wide screens, centred on phones), side (right, wide only), screen.
const X = {
  rapola: { screen: ['e-surec'], async main(a) { a(P.folderAt(.9, .6, 5.5, 0, { color: '#c99a5c', tabs: [[3.4], [-1.2]] }), P.folderAt(.2, -.2, 1.5, .1, { color: '#c08a4c' }), P.folderAt(.5, -.4, 3, .2, { color: '#cd9d60', tab: true, tabX: -3 }), await P.doc('form-emre', -.4, 0, 3.4, .32, { lift: .35, seed: 3 }), P.clipAt(-4.9, 7.9, 3.4, .66), P.pencilAt(10.4, 5.2, -84.5)) },
    async side(a) { a(P.folderAt(8.6, .8, -6, 0, { color: '#c4904f', tab: true, tabX: 3, tabs: [[2]] }), await P.doc('liste-aday', 7.8, .4, -4, .12, { seed: 5 }), await P.doc('form-bos', 17, -1.4, 7, .3, { seed: 8 }), await P.sticky('yap-ara', 19.6, 6, -7, .5)) } },
  bestjobs: { screen: ['s-bestjobs', { ax: .5 }], async main(a) { a(await P.doc('baski-forum', 2.2, .7, 7, 0, { seed: 4 }), await P.doc('baski-vize', -2.4, .2, -4, .14, { seed: 6 }), await P.pad('not-almanya', .3, -.6, 3, .3), await P.sticky('yap-link', 6.2, 5.8, 9, .55), await P.sticky('yap-ev', -6.2, -5.4, -8, .55), P.pencilAt(3, -7.6, 38, .95, 11)) },
    async side(a) { a(P.book(11, 15.4, 1.3, '#8c1a20', ['Almanya', 'Gezi rehberi', 'eski baskı'], 7.2, .5, -5), await P.doc('baski-forum', 17.6, -.6, 5, .02, { seed: 9 }), await P.sticky('yap-vize', 15.4, 6.6, -6, .5), await P.sticky('yap-ev', 20.6, -5.4, 8, .5)) } },
  eduplatform: { screen: ['s-edu', { w: 23, h: 13.2, ax: 0 }], async main(a) { a(P.book(13.4, 17.6, 1.7, '#3a3d42', null, .6, .2, 5), P.book(12.4, 16.6, 1.3, '#a8181f', ['Almanca', 'Çalışma kitabı', 'A1'], .1, .1, -3, 1.7), await P.doc('ders-notu', -1.8, -3.4, 6, 3.02, { seed: 2, s: .86 }), await P.sticky('yap-quiz', 5, 5.4, -8, 3.1), P.pencilAt(10.2, 5.6, -80)) },
    async side(a) { a(await P.doc('quiz', 7.6, .8, -6, .02, { seed: 3 }), P.book(10.6, 14.4, 1.2, '#d8cdbb', ['Kelimeler', '1000 sözcük'], 17.4, -.6, 6, 0, '#2a2624'), await P.doc('ders-notu', 12.4, -3.4, -14, .1, { seed: 11, s: .8 })) } },
  'rapola-egitim': { screen: ['s-egitim', { w: 23, h: 13.2, ax: 0 }], async main(a) { a(P.folderAt(1.2, .4, 6, 0, { w: 15.4, color: '#c4904f', tabs: [[4]] }), await P.doc('yoklama', -.2, .2, 2.6, .12, { seed: 5 }), P.clipAt(-5.2, 8.1, 2.6, .42), await P.doc('not-hakedis', 4.6, -4.2, -9, .5, { seed: 7, s: .74 }), await P.sticky('yap-hakedis', -5.2, -5.8, 7, .42), P.pencilAt(11, 5.4, -86)) },
    async side(a) { a(await P.doc('program', 9.2, 4, -4, .02, { seed: 6 }), await P.doc('yoklama', 16, -2.4, 6, .16, { seed: 9, s: .86 }), await P.sticky('yap-ara', 7, -5.6, -9, .1)) } },
  fileforge: { screen: ['s-fileforge', { w: 23, h: 13.2, ax: .5 }], async main(a) { a(await P.doc('dosya-pdf', -3, 4.4, 5, 0, { seed: 1, s: .74 }), await P.doc('dosya-docx', -1, 1.4, 2, .12, { seed: 2, s: .74 }), await P.doc('dosya-xlsx', 1, -1.6, -1, .24, { seed: 3, s: .74 }), await P.doc('dosya-pptx', 3, -4.6, -4, .36, { seed: 4, s: .74 }), await P.sticky('yap-toplu', 6.6, 5.4, 6, .3), P.usb(-7, -7.4, 24)) },
    async side(a) { a(await P.doc('dosya-jpg', 8.4, .6, -5, .02, { seed: 5, s: .9 }), await P.doc('dosya-png', 15.8, -.8, 7, .14, { seed: 6, s: .9 }), P.usb(20.8, 7.4, -30, '#2a2a2d'), P.clipAt(12.4, -8.6, 160, .02, .9)) } },
  nakliye: { screen: ['s-nakliye', { w: 23, h: 13.2, ax: .28 }], async main(a) { a(P.folderAt(1, .4, -5, 0, { color: '#c08a4c', w: 13 }), await P.pad('telefon-defteri', -.6, .2, 4, .1, .7), await P.card('kart-nakliye', 5, -6, -12, .86), await P.card('kart-bos', 4.4, 6.2, 9, .86), await P.sticky('yap-ara', -5.4, -5.8, -6, .9), P.pencilAt(10.6, 5.2, -82)) },
    async side(a) { a(await P.card('kart-nakliye', 6.4, 4.4, 8, .02, 1), await P.card('kart-bos', 9.4, .2, -7, .1, 1), await P.card('kart-nakliye', 7, -4.6, 3, .02, 1), await P.pad('telefon-defteri', 17.8, -.4, -5, 0, .5)) } },
  'firat-efe': { screen: ['s-kombi', { w: 23, h: 13.2, ax: 0 }], async main(a) { a(await P.doc('servis-pembe', 2.4, .9, 8, 0, { seed: 3 }), await P.doc('servis-formu', -.6, .1, 1.6, .14, { seed: 6 }), P.clipAt(-3.8, 7.4, 1.6, .44, 1.05), await P.card('kart-kombi', 5, -6, -11, .5), await P.sticky('yap-bakim', -5.6, -5.4, -7, .4), P.pencilAt(10.4, 5, -83)) },
    async side(a) { a(await P.doc('servis-formu', 8, .4, -7, .02, { seed: 8, s: .94 }), await P.doc('servis-pembe', 15.8, -1, 5, .16, { seed: 9, s: .94 }), await P.card('kart-kombi', 19, 6.8, 12, .5), await P.sticky('yap-ara', 7, -7, 9, .4)) } },
  'sedat-fitness': { screen: ['s-fitness', { w: 23, h: 13.2, ax: .5 }], async main(a) { const b = K.mesh(K.slab(K.rr(15, 19.6, .7), .35, .06, 3), K.M.kraft('#9a6a3c')); b.rotation.z = .05; a(b, await P.doc('antrenman', -.1, -.4, 3, .37, { seed: 4 }), P.clipAt(.1, 8.6, 3, .55, 1.3), await P.sticky('yap-su', 6, -5.4, -9, .55), P.pencilAt(10.8, 5.2, -85)) },
    async side(a) { a(await P.doc('not-beslenme', 8, .6, -6, .02, { seed: 7 }), await P.doc('antrenman', 16.4, -1, 6, .14, { seed: 10, s: .9 }), await P.sticky('yap-su', 11, 7, 8, .4)) } },
  'toplu-sifre': { screen: ['s-sifre', { w: 23, h: 13.2, ax: 0 }], async main(a) { a(await P.doc('sifre-liste', 2.6, .8, 8, 0, { seed: 2 }), await P.doc('sifre-liste', 1, .4, 4.4, .13, { seed: 3 }), await P.doc('sifre-liste', -.8, 0, .8, .26, { seed: 4 }), P.clipAt(-4.6, 8, .8, .58, 1.1), await P.sticky('yap-sifre', 5.4, -5.6, -8, .66), P.pencilAt(10.8, 5, -84)) },
    async side(a) { a(await P.doc('liste-aday', 8, .4, -5, .02, { seed: 5 }), await P.doc('sifre-liste', 16.4, -.8, 6, .14, { seed: 8 }), await P.sticky('yap-sifre', 19.4, 6.4, 9, .4), await P.sticky('yap-toplu', 6.4, -6.6, -6, .3)) } },
  'video-yonetim': { screen: ['s-video', { ax: .5 }], async main(a) { a(P.folderAt(1.2, .5, 6, 0, { color: '#c99a5c', w: 13.4, tab: true, tabX: 2 }), await P.pad('zoom-liste', -.6, 0, 2.4, .1), await P.sticky('yap-link2', 5.8, 5, 9, .6), await P.sticky('yap-kayit', -5.6, -5.6, -8, .62), P.usb(8.4, -6.6, 32), P.usb(9.6, -3.4, -18, '#2a2a2d')) },
    async side(a) { a(await P.doc('zoom-liste', 8.2, .4, -6, .02, { seed: 5 }), await P.doc('program', 16.6, 2.6, 5, .1, { seed: 7, s: .84 }), P.usb(14, -6.4, 12, '#6b6762'), P.usb(19.6, -5.4, -40), await P.sticky('yap-kayit', 7, -6.8, 7, .3)) } },
}
export const PROJECTS = Object.keys(X)
export function project(slug, when, mobile) {
  return async (scene, theme) => {
    const x = X[slug], dark = theme === 'dark', g = new THREE.Group(); scene.add(K.desk(theme)); P.lights(scene, theme, -1)
    if (when === 'once') { const m = new THREE.Group(); await x.main((...o) => m.add(...o)); m.position.set(mobile ? -.6 : -13, mobile ? -1 : -.95, 0); if (!mobile) m.scale.setScalar(.94); g.add(m); if (!mobile) await x.side((...o) => g.add(...o)) }
    else { const [name, o] = x.screen; g.add(await P.tabletAt(name, mobile ? 0 : 13.2, mobile ? .4 : .9, 0, { ...o, dark })); if (!mobile) g.add(P.notebook(-14.6, -.2, 4), P.pencilAt(-4.4, 5.4, -86, 0, 11.6)) }
    scene.add(g)
    const aspect = mobile ? .94 : 2.208; return { camera: camera(mobile ? { w: 24.4, aspect, cy: 0 } : { w: 52.8, aspect }), aspect, exposure: 1 }
  }
}
