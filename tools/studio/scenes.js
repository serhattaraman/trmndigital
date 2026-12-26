import * as K from './kit.js'
import { hero } from './hero.js'
import { service, SERVICES, tile, TILES } from './services.js'
import { project, PROJECTS } from './projects.js'
const { THREE } = K
export const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('image ' + src)); i.src = src })
export const SCENES = { hero, 'hero-mobil': hero }
for (const p of PROJECTS) for (const w of ['once', 'sonra']) { SCENES[p + '-' + w] = project(p, w, false); SCENES[p + '-' + w + '-mobil'] = project(p, w, true) }
for (const n of SERVICES) SCENES[n] = service(n)
for (const n of TILES) SCENES["t-" + n] = tile(n)
export function camera({ cx = 0, cy = 0, w, aspect, dist = 110, tilt = 10 }) { const h = w / aspect, c = new THREE.PerspectiveCamera(2 * Math.atan(h / 2 / dist) * 180 / Math.PI, aspect, 1, 600); c.position.set(cx, cy - tilt, Math.sqrt(dist * dist - tilt * tilt)); c.up.set(0, 1, 0); c.lookAt(cx, cy, 0); return c }
export async function build(name, theme) { const f = SCENES[name]; if (!f) throw new Error('no scene ' + name); const scene = new THREE.Scene(); const r = await f(scene, theme, name); return { scene, ...r } }
