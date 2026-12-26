import type { Scene } from '@/components/site/ThemedImage'
import { DESK, NOTES, projectScene, service } from '../scenes'

const nakliye = projectScene('ferhat-cimen-nakliye-web-sitesi')!.before
/** Cover photograph of each article. */
const COVERS: Record<string, Scene> = {
  'diyarbakirdaki-isletmeler-icin-dijital-donusum-rehberi': { ...projectScene('rapola-aday-takip-egitim-yonetim-platformu')!.before, mobile: undefined },
  'web-tasarim-fiyatlarini-belirleyen-5-kritik-faktor': service('otomasyon'),
  'kurumsal-web-sitesi-yaptirirken-nelere-dikkat-edilmeli': service('web'),
  'ozel-yazilim-mi-hazir-sistem-mi': service('ozel-yazilim'),
  'google-ads-icin-donusum-odakli-site-nasil-hazirlanir': service('ads-seo'),
  'kucuk-isletmeler-icin-profesyonel-web-sitesi-neden-onemlidir': { ...nakliye, mobile: undefined },
  'yonetim-panelli-site-isletmelere-ne-kazandirir': service('api'),
  'dogru-web-tasarim-ajansi-nasil-secilir': NOTES,
}
export const postScene = (slug: string): Scene => COVERS[slug] ?? DESK
