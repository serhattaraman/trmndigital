import * as THREE from 'three'
export { THREE }
// ---------- deterministic noise
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
// tileable value noise, period p cells over [0,1)
function lattice(p, seed) { const r = rng(seed), a = new Float32Array(p * p); for (let i = 0; i < a.length; i++) a[i] = r(); return a }
export function noiseField(n, octaves, seed) { // octaves: [[cells, amp, stretchX?]]
  const out = new Float32Array(n * n); let total = 0
  octaves.forEach(([px, amp, py = px], o) => { total += amp
    const P = Math.max(px, py), l = lattice(P, seed + o * 101)
    const xi = new Int32Array(n), xj = new Int32Array(n), xf = new Float32Array(n)
    for (let x = 0; x < n; x++) { const u = x / n * px, i = Math.floor(u), f = u - i; xi[x] = i % px; xj[x] = (i + 1) % px; xf[x] = f * f * (3 - 2 * f) }
    for (let y = 0; y < n; y++) { const v = y / n * py, i = Math.floor(v), g = v - i, f = g * g * (3 - 2 * g), a = (i % py) * P, b = ((i + 1) % py) * P
      for (let x = 0; x < n; x++) { const t = xf[x], c = l[a + xi[x]] * (1 - t) + l[a + xj[x]] * t, d = l[b + xi[x]] * (1 - t) + l[b + xj[x]] * t; out[y * n + x] += amp * (c * (1 - f) + d * f) } }
  })
  for (let i = 0; i < out.length; i++) out[i] /= total
  return out
}
export function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c }
export function normalFrom(field, n, strength) {
  const c = canvas(n), g = c.getContext('2d'), im = g.createImageData(n, n), d = im.data
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const l = field[y * n + (x + n - 1) % n], r = field[y * n + (x + 1) % n], u = field[((y + n - 1) % n) * n + x], b = field[((y + 1) % n) * n + x]
    let nx = (l - r) * strength, ny = (b - u) * strength; const L = Math.hypot(nx, ny, 1), i = (y * n + x) * 4
    d[i] = (nx / L * .5 + .5) * 255; d[i + 1] = (ny / L * .5 + .5) * 255; d[i + 2] = (1 / L * .5 + .5) * 255; d[i + 3] = 255 }
  g.putImageData(im, 0, 0); return tex(c, false)
}
export function tex(src, srgb = true) { const t = new THREE.CanvasTexture(src); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t }
export function tint(field, n, a, b, contrast = 1) { const c = canvas(n), g = c.getContext('2d'), im = g.createImageData(n, n), A = new THREE.Color(a), B = new THREE.Color(b); A.convertLinearToSRGB(); B.convertLinearToSRGB()
  for (let i = 0; i < n * n; i++) { const t = Math.min(1, Math.max(0, (field[i] - .5) * contrast + .5)); im.data[i * 4] = (A.r + (B.r - A.r) * t) * 255; im.data[i * 4 + 1] = (A.g + (B.g - A.g) * t) * 255; im.data[i * 4 + 2] = (A.b + (B.b - A.b) * t) * 255; im.data[i * 4 + 3] = 255 }
  g.putImageData(im, 0, 0); return c }
export const once = f => { let v; return () => v ??= f() }
const N = 1024
// shared fields
export const F = {
  leather: once(() => noiseField(N, [[170, .5], [84, .8], [40, .35], [300, .3]], 7)),
  fibre: once(() => { const a = noiseField(N, [[60, .7], [130, .9], [260, .6]], 21), b = noiseField(N, [[40, 1, 160], [160, .8, 40]], 33); return a.map((v, i) => v * .72 + b[i] * .28) }),
  kraft: once(() => noiseField(N, [[24, .5, 220], [240, .4, 60], [380, .7]], 55)),
  wood: once(() => noiseField(N, [[4, 1, 110], [8, .8, 260], [3, .5, 34], [180, .15, 400]], 70)),
  plaster: once(() => noiseField(N, [[14, .5], [60, .5], [200, .7], [420, .5]], 91)),
}
const NM = { leather: once(() => normalFrom(F.leather(), N, 2.6)), fibre: once(() => normalFrom(F.fibre(), N, 2.1)), kraft: once(() => normalFrom(F.kraft(), N, 1.0)), wood: once(() => normalFrom(F.wood(), N, .8)), plaster: once(() => normalFrom(F.plaster(), N, 1.1)) }
export function nm(name, rx, ry = rx) { const t = NM[name]().clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t }

// ---------- materials
export const M = {
  metal: (c = '#8d8a86', r = .28) => new THREE.MeshPhysicalMaterial({ color: c, metalness: 1, roughness: r }),
  wire: () => new THREE.MeshPhysicalMaterial({ color: '#c9b8a8', metalness: 1, roughness: .16 }),
  blackSteel: () => new THREE.MeshPhysicalMaterial({ color: '#0c0c0d', metalness: .2, roughness: .34, clearcoat: .5, clearcoatRoughness: .25 }),
  brass: () => new THREE.MeshPhysicalMaterial({ color: '#cf9d3f', metalness: 1, roughness: .24 }),
  lacquer: c => new THREE.MeshPhysicalMaterial({ color: c, roughness: .3, clearcoat: 1, clearcoatRoughness: .09 }),
  matte: (c, r = .7) => new THREE.MeshPhysicalMaterial({ color: c, roughness: r }),
  paper: (map, rep = 2, alphaMap) => new THREE.MeshPhysicalMaterial({ map, roughness: .92, normalMap: nm('fibre', rep), normalScale: new THREE.Vector2(.95, .95), side: THREE.DoubleSide, ...(alphaMap ? { alphaMap, alphaTest: .5 } : {}) }),
  kraft: (c = '#c58f4e') => { const col = new THREE.Color(c), hi = col.clone().lerp(new THREE.Color('#ffffff'), .1), lo = col.clone().multiplyScalar(.82); const t = tex(tint(F.kraft(), N, lo, hi, 1.6)); t.repeat.set(1.4, 1.4); return new THREE.MeshPhysicalMaterial({ map: t, roughness: .86, normalMap: nm('kraft', 1.4), normalScale: new THREE.Vector2(.4, .4) }) },
}
// ---------- geometry helpers
export function mesh(g, m, x = 0, y = 0, z = 0) { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); return o }
export function planarUV(g) { g.computeBoundingBox(); const b = g.boundingBox, p = g.attributes.position, uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) - b.min.x) / (b.max.x - b.min.x); uv[i * 2 + 1] = (p.getY(i) - b.min.y) / (b.max.y - b.min.y) } g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); return g }
export function rr(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; r = Math.min(r, w / 2, h / 2); s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s }
export function slab(shape, depth, bevel = 0, seg = 4) { const g = new THREE.ExtrudeGeometry(shape, { depth: Math.max(.001, depth - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: seg, curveSegments: 24 }); g.translate(0, 0, bevel); return planarUV(g) }
/** A sheet with a gentle curl; z(u,v) in 0..1 coordinates. */
export function sheet(w, h, mat, z = () => 0, seg = 70) { const g = new THREE.PlaneGeometry(w, h, seg, seg), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, z(p.getX(i) / w + .5, p.getY(i) / h + .5)); g.computeVertexNormals(); return new THREE.Mesh(g, mat) }
export const curl = (amt = .35, seed = 1) => { const r = rng(seed), a = r() * 6, b = r() * 6; return (u, v) => { const cx = Math.abs(u - .5) * 2, cy = Math.abs(v - .5) * 2; return .02 + amt * (.55 * Math.pow(cx * cy, 3) + .12 * (1 + Math.sin(u * 3 + a) * Math.cos(v * 2.4 + b))) } }

// ---------- objects
export function pencil(len = 17, color = '#d3121c') {
  const R = .36, g = new THREE.Group(), A = 96, tip = 2.9, rows = []
  const hex = a => { const k = ((a % (Math.PI / 3)) + Math.PI / 3) % (Math.PI / 3) - Math.PI / 6; return Math.min(R, R * .885 / Math.cos(k)) }
  const ts = []; for (let i = 0; i <= 170; i++) ts.push(tip * 1.25 * i / 170); ts.push(len - 1.7)
  const cone = t => .035 + t * (R * 1.0 - .035) / tip
  for (const t of ts) { const row = []; for (let j = 0; j <= A; j++) { const a = j / A * Math.PI * 2, h = hex(a), c = cone(t), r = Math.min(h, c); row.push([t, Math.cos(a) * r, Math.sin(a) * r, c < h ? (c < .125 ? 2 : 1) : 0]) } rows.push(row) }
  const buckets = [[], [], []]
  for (let i = 0; i < rows.length - 1; i++) for (let j = 0; j < A; j++) { const q = [rows[i][j], rows[i + 1][j], rows[i + 1][j + 1], rows[i][j + 1]], k = Math.round((q[0][3] + q[1][3] + q[2][3] + q[3][3]) / 4); for (const f of [[0, 2, 1], [0, 3, 2]]) for (const v of f) buckets[k].push(q[v][0], q[v][1], q[v][2]) }
  const wt = tint(F.wood(), N, '#c98e57', '#efc592', 1.5)
  const mats = [M.lacquer(color), new THREE.MeshPhysicalMaterial({ map: tex(wt), roughness: .75 }), new THREE.MeshPhysicalMaterial({ color: '#1b1b1d', metalness: .35, roughness: .38 })]
  buckets.forEach((b, k) => { let q = new THREE.BufferGeometry(); const pos = new Float32Array(b); q.setAttribute('position', new THREE.BufferAttribute(pos, 3)); const uv = new Float32Array(pos.length / 3 * 2); for (let i = 0; i < pos.length / 3; i++) { uv[i * 2] = pos[i * 3] / 6; uv[i * 2 + 1] = Math.atan2(pos[i * 3 + 2], pos[i * 3 + 1]) / 6.283 * .3 } q.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); q.computeVertexNormals(); g.add(new THREE.Mesh(q, mats[k])) })
  const lathe = (pts, m, x) => { const l = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 64); l.rotateZ(-Math.PI / 2); const o = new THREE.Mesh(l, m); o.position.x = x; g.add(o) }
  const fer = [[.37, 0]]; for (let i = 0; i <= 60; i++) { const t = i / 60 * 1.45, band = (t > .12 && t < .5) || (t > .95 && t < 1.33); fer.push([.385 + (band ? Math.abs(Math.sin((t) * 24)) * .028 : 0), t]) } fer.push([.36, 1.46])
  lathe(fer, M.brass(), len - 1.75)
  const er = [[.35, 0], [.35, .55]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; er.push([.2 + Math.cos(a) * .15, .55 + Math.sin(a) * .15]) } er.push([.0001, .7])
  lathe(er, M.matte('#c4474a', .8), len - .3)
  g.children.forEach(c => c.rotateX(.26)); g.userData.r = R; return g // origin at the tip, body along +x, resting height R
}
export function clip(s = 1) { // jaw edge at y=0, handles towards +y
  const g = new THREE.Group(), steel = M.blackSteel(), W = 3.3
  const prof = new THREE.Shape(); prof.moveTo(0, .14); prof.lineTo(2.15, 1.12); prof.quadraticCurveTo(2.42, 1.2, 2.42, .95); prof.lineTo(2.42, -.55); prof.lineTo(2.34, -.55); prof.lineTo(2.34, .92); prof.quadraticCurveTo(2.33, 1.08, 2.15, 1.0); prof.lineTo(0, .03)
  const b = new THREE.ExtrudeGeometry(prof, { depth: W - .06, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 12 }); b.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0))) // profile x -> y, y -> z
  b.computeBoundingBox(); const bb = b.boundingBox; b.translate(-(bb.min.x + bb.max.x) / 2, 0, 0)
  g.add(new THREE.Mesh(b, steel))
  for (const [x, w] of [[-1.17, .95], [0, .82], [1.17, .95]]) { const c = new THREE.CylinderGeometry(.17, .17, w, 32); c.rotateZ(Math.PI / 2); g.add(mesh(c, steel, x, .02, .17)) }
  const P = [[-.62, .02, .2], [-.6, .3, .42], [-.5, 1.2, .85], [-.42, 2.1, 1.28], [-.42, 2.7, 1.3], [-.62, 3.25, 1.26], [-.86, 3.75, 1.2], [-.7, 4.35, 1.14], [0, 4.62, 1.1]]
  const pts = [...P, ...P.slice(0, -1).reverse().map(([x, y, z]) => [-x, y, z])].map(p => new THREE.Vector3(...p))
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, false, 'centripetal'), 240, .068, 16), M.wire()))
  g.scale.setScalar(s); return g
}
export function tablet(w, h, ui, { glow = .95, body = '#6b6661', bezel = .95, r = 1.15, cut } = {}) {
  const g = new THREE.Group()
  g.add(new THREE.Mesh(slab(rr(w, h, r), .5, .14, 6), M.metal(body, .3)))
  const glass = new THREE.MeshPhysicalMaterial({ color: '#040405', roughness: .12, clearcoat: 1, clearcoatRoughness: .03 })
  g.add(mesh(slab(rr(w - .2, h - .2, r - .1), .035, .012, 3), glass, 0, 0, .49))
  const sw = w - bezel * 2, sh = h - bezel * 2
  const scr = new THREE.MeshPhysicalMaterial({ color: '#000000', emissive: '#ffffff', emissiveMap: ui, emissiveIntensity: glow, roughness: .22, clearcoat: .6, clearcoatRoughness: .06 })
  g.add(mesh(planarUV(new THREE.ShapeGeometry(rr(sw, sh, .22), 12)), scr, 0, 0, .529))
  g.add(mesh(new THREE.CircleGeometry(.09, 24), new THREE.MeshPhysicalMaterial({ color: '#0d1420', roughness: .05 }), 0, h / 2 - bezel * .52, .527))
  g.userData = { sw, sh, top: .53 }; return g
}
export function folder(w, h, { color, tab, tabW = 6, tabX = 0, t = .09 } = {}) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2, r = .45
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y)
  if (tab) { const a = tabX + tabW / 2, b = tabX - tabW / 2; s.lineTo(a + .5, y); s.quadraticCurveTo(a, y, a - .1, y + .5); s.quadraticCurveTo(a - .2, y + .9, a - .7, y + .9); s.lineTo(b + .7, y + .9); s.quadraticCurveTo(b + .2, y + .9, b + .1, y + .5); s.quadraticCurveTo(b, y, b - .5, y) }
  s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y)
  return new THREE.Mesh(slab(s, t, .02, 2), M.kraft(color))
}
// ---------- set: desk + light
export function desk(theme) {
  const dark = theme === 'dark', g = new THREE.PlaneGeometry(150, 110), n = N
  const map = dark ? tex(tint(F.leather(), n, '#121213', '#1f1e20', 1.3)) : tex(tint(F.plaster(), n, '#c4c0b9', '#d4d0c9', 1.3)); map.repeat.set(12, 8.8)
  const m = new THREE.MeshPhysicalMaterial({ map, roughness: dark ? .62 : .8, normalMap: nm(dark ? 'leather' : 'plaster', 12, 8.8), normalScale: new THREE.Vector2(dark ? .3 : .26, dark ? .3 : .26) })
  return new THREE.Mesh(g, m)
}
export function env(top, bottom, k) { // soft room: brighter above
  const w = 32, h = 16, d = new Float32Array(w * h * 4), T = new THREE.Color(top), B = new THREE.Color(bottom)
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = y / (h - 1), c = B.clone().lerp(T, t), i = (y * w + x) * 4; d[i] = c.r * k; d[i + 1] = c.g * k; d[i + 2] = c.b * k; d[i + 3] = 1 }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.FloatType); t.mapping = THREE.EquirectangularReflectionMapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t
}
export function rect(color, I, w, h, pos, target = [0, 0, 0]) { const l = new THREE.RectAreaLight(color, I, w, h); l.position.set(...pos); l.lookAt(...target); return l }
/** Sun through a blind: `bands` are quads on the desk that stay lit. */
export function blinds(P, zb, size, color, I, bands) {
  const g = new THREE.Group(), at = ([x, y]) => new THREE.Vector2(x + (P[0] - x) * zb / P[2], y + (P[1] - y) * zb / P[2])
  const s = new THREE.Shape(), sx = Math.sign(P[0]) || 1, a = at([-28 * sx, -15]), b = at([40 * sx, 26]), x0 = Math.min(a.x, b.x) - (sx > 0 ? .5 : 25), x1 = Math.max(a.x, b.x) + (sx > 0 ? 25 : .5), y0 = a.y - .5, y1 = b.y + 25; s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1)
  const xa = -27 * sx, xb = 39 * sx, lim = [[0, Math.min(xa, xb), 1], [0, Math.max(xa, xb), -1], [1, -14.4, 1], [1, 25, -1]]
  const clipQ = q => { for (const [ax, v, d] of lim) { const o = []; q.forEach((p, i) => { const n = q[(i + 1) % q.length], a = (p[ax] - v) * d >= 0, b = (n[ax] - v) * d >= 0; if (a) o.push(p); if (a !== b) { const t = (v - p[ax]) / (n[ax] - p[ax]); o.push([p[0] + (n[0] - p[0]) * t, p[1] + (n[1] - p[1]) * t]) } }); q = o } return q }
  bands = bands.map(clipQ).filter(q => q.length > 2)
  for (const q of bands) s.holes.push(new THREE.Path(q.map(at)))
  g.userData.card = mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color: '#000' }), 0, 0, zb)
  g.userData.card.material = new THREE.MeshPhysicalMaterial({ color: '#000', roughness: 1, side: THREE.DoubleSide })
  g.add(g.userData.card, rect(color, I, size, size, P, bands.length ? [...bands[0][0], 0] : [0, 0, 0])); return g
}
