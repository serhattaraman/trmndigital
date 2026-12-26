import type { Scene } from '@/components/site/ThemedImage'

// Photographs in /public/gorsel, rendered by tools/studio (see docs/trmn-digital-premium/ASSETS.md).
const wide = { width: 2080, height: 942, widths: [828, 1280, 2080] }
const tall = { width: 960, height: 1021, widths: [640, 960] }

export const HERO: Scene = { name: 'hero', width: 2720, height: 1360, widths: [1280, 1920, 2720], mobile: { name: 'hero-mobil', width: 1200, height: 1069, widths: [640, 828, 1200] } }
export const DESK: Scene = { name: 'masa', width: 2080, height: 945, widths: wide.widths }
export const NOTES: Scene = { name: 'iletisim', width: 1200, height: 1143, widths: [640, 1200] }

export const service = (name: string): Scene => ({ name: `h-${name}`, width: 1600, height: 1067, widths: [640, 1080, 1600] })
export const tile = (name: string): Scene => ({ name: `t-${name}`, width: 640, height: 717, widths: [400, 640] })

export type BeforeAfterScene = { before: Scene; after: Scene; beforeAlt: string; afterAlt: string; note: string }

/** The desk before and after each project, by project address. */
const PROJECT_SCENES: Record<string, { key: string; before: string; after: string; note?: string }> = {
  'rapola-aday-takip-egitim-yonetim-platformu': { key: 'rapola', before: 'kâğıt aday dosyası, takip listesi ve başvuru formları', after: 'adayın bütün süreci tablette tek ekranda', note: '“Önce” sahnesi ve aday kaydı temsilîdir.' },
  'bestjobsgermany-almanya-rehber-ve-topluluk-platformu': { key: 'bestjobs', before: 'basılı rehber, el yazısı notlar ve forum çıktıları', after: 'Almanya deneyim haritası tablette' },
  'eduplatform-online-e-itim-ve-renci-y-netim-sistemi': { key: 'eduplatform', before: 'ders kitabı, kâğıt quiz ve kelime listesi', after: 'öğrencinin ders ekranı tablette' },
  'rapola-ogretmen-paneli': { key: 'rapola-egitim', before: 'kâğıt yoklama listesi ve ders programı', after: 'öğretmenin aylık ders takvimi tablette' },
  'fileforge-pdf-converter-platformu': { key: 'fileforge', before: 'farklı türde belgeler ve USB bellekler', after: 'dosya dönüştürme ekranı tablette' },
  'ferhat-cimen-nakliye-web-sitesi': { key: 'nakliye', before: 'kartvizitler ve deftere yazılmış taşıma işleri', after: 'nakliye firmasının web sitesi tablette' },
  'firat-efe-kombi-teknik-servis': { key: 'firat-efe', before: 'kâğıt servis formları ve notlar', after: 'teknik servisin web sitesi tablette' },
  'sedat-haznedar-fitness-online-kocluk-platformu': { key: 'sedat-fitness', before: 'el yazısı antrenman programı ve beslenme notları', after: 'koçluk web sitesi tablette' },
  'toplu-sifre-olusturucu-otomasyon-paneli': { key: 'toplu-sifre', before: 'elle doldurulan kullanıcı listeleri', after: 'toplu şifre paneli tablette' },
  'video-yonetim-sistemi-zoom-kayit': { key: 'video-yonetim', before: 'ders kaydı notları ve USB bellekler', after: 'video yönetim ekranı tablette' },
}

/** null for a project added later in the admin panel: its own screenshot is shown instead. */
export function projectScene(slug: string): BeforeAfterScene | null {
  const found = PROJECT_SCENES[slug]
  if (!found) return null
  const layer = (state: string): Scene => ({ name: `${found.key}-${state}`, ...wide, mobile: { name: `${found.key}-${state}-mobil`, ...tall } })
  return { before: layer('once'), after: layer('sonra'), beforeAlt: `Önce: ${found.before}`, afterAlt: `Sonra: ${found.after}`, note: found.note ?? '“Önce” sahnesi temsilîdir.' }
}
