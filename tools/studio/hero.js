import * as K from './kit.js'
import { camera, image } from './scenes.js'
const { THREE } = K
const X = px => (px - 793) / 30, Y = py => -(py - 470) / 30, ANG = 7.2 * Math.PI / 180
const TC = [11.55, .13], TW = 23.2, TH = 14.1, BZ = .95
// chart in screen units (origin = screen centre)
const CH = { x0: -9.1, x1: 9.2, y0: -1.0, y1: 3.5 }, PTS = [[0, .04], [.17, .3], [.24, .27], [.37, .52], [.505, .4], [.6, .56], [.645, .54], [.76, .73], [.87, .72], [1, .98]]
const chart = PTS.map(([u, v]) => [CH.x0 + u * (CH.x1 - CH.x0), CH.y0 + v * (CH.y1 - CH.y0)])
const toWorld = ([x, y]) => [TC[0] + x * Math.cos(ANG) - y * Math.sin(ANG), TC[1] + x * Math.sin(ANG) + y * Math.cos(ANG)]
// ---- tablet interface
function ui(dark) {
  const S = 96, w = (TW - BZ * 2) * S, h = (TH - BZ * 2) * S, c = K.canvas(w, h), g = c.getContext('2d'), P = (x, y) => [(x + (TW / 2 - BZ)) * S, ((TH / 2 - BZ) - y) * S]
  g.fillStyle = '#f1f0f0'; g.fillRect(0, 0, w, h)
  const card = (x0, y1, x1, y0) => { const [a, b] = P(x0, y1), [d, e] = P(x1, y0); g.beginPath(); g.roundRect(a, b, d - a, e - b, .5 * S); g.fillStyle = '#fbfbfb'; g.fill(); g.strokeStyle = '#dcdadb'; g.lineWidth = 3; g.stroke() }
  card(-9.8, 4.2, 9.9, -1.5); card(-9.8, -2, 9.9, -5.5)
  g.strokeStyle = '#ebe9ea'; g.lineWidth = 2.5; for (let i = 0; i <= 4; i++) { const y = CH.y0 + i / 4 * (CH.y1 - CH.y0); g.beginPath(); g.moveTo(...P(CH.x0, y)); g.lineTo(...P(CH.x1, y)); g.stroke() } for (let i = 0; i <= 8; i++) { const x = CH.x0 + i / 8 * (CH.x1 - CH.x0); g.beginPath(); g.moveTo(...P(x, CH.y0)); g.lineTo(...P(x, CH.y1)); g.stroke() }
  const bar = (x, y, l, col = '#a9a8aa', t = .32) => { const [a, b] = P(x, y + t / 2); g.fillStyle = col; g.beginPath(); g.roundRect(a, b, l * S, t * S, t * S * .4); g.fill() }
  ;[[-2.7, 3.2], [-3.75, 3.2], [-4.8, 2.6]].forEach(([y, l]) => { const [a, b] = P(-1.6, y + .32); g.fillStyle = '#a3a2a4'; g.beginPath(); g.roundRect(a, b, .66 * S, .66 * S, .12 * S); g.fill(); bar(-.45, y, l) })
  const [cx, cy] = P(5.0, -3.75), R = 1.2 * S; let a = -Math.PI / 2 - .1; for (const [f, col] of [[.32, '#e3101f'], [.2, '#d50d1b'], [.17, '#ec3440'], [.13, '#f3767d'], [.18, '#f7a9ad']]) { g.beginPath(); g.strokeStyle = col; g.lineWidth = .62 * S; g.arc(cx, cy, R, a, a + f * Math.PI * 2 + .004); g.stroke(); a += f * Math.PI * 2 }
  ;[-2.75, -3.75, -4.75].forEach((y, i) => { const [a, b] = P(7.15, y); g.fillStyle = ['#e3303b', '#ec6a72', '#f1949a'][i]; g.beginPath(); g.arc(a, b, .17 * S, 0, 7); g.fill(); bar(7.6, y, [2, 1.9, 1.85][i], '#adacae', .28) })
  return K.tex(c)
}
// ---- pencil drawing on torn paper, drawn in reference pixels
const TEAR = [[630, 241], [1178, 163], [1000, 752], [722, 802]], BOX = [606, 140, 1200, 826], ZS = 3.45
function drawing(logo, dark) {
  const w = Math.round((BOX[2] - BOX[0]) * ZS), h = Math.round((BOX[3] - BOX[1]) * ZS), col = K.canvas(w, h), g = col.getContext('2d'), al = K.canvas(w, h), q = al.getContext('2d'), r = K.rng(11)
  const tint = K.tint(K.F.fibre(), 1024, '#eadfce', '#faf3e8', 1.2); g.fillStyle = g.createPattern(tint, 'repeat'); g.fillRect(0, 0, w, h)
  const px = ([x, y]) => [(x - BOX[0]) * ZS, (y - BOX[1]) * ZS]
  // torn outline: fractal wobble along every edge
  const edge = (a, b, amp, seed) => { const R = K.rng(seed), n = 420, out = [], H = [...Array(5)].map((_, k) => { const m = [4, 11, 29, 71, 170][k]; return [...Array(m + 2)].map(() => R() - .5) }), A = [1.5, 1.1, .9, .7, .55]; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); for (let i = 0; i < n; i++) { const t = i / n; let d = 0; H.forEach((l, k) => { const p = t * (l.length - 2), j = Math.floor(p), f = p - j; d += (l[j] * (1 - f) + l[j + 1] * f) * A[k] }); d *= amp * Math.min(1, Math.min(t, 1 - t) * 40); out.push([a[0] + dx * t - dy / L * d, a[1] + dy * t + dx / L * d]) } return out }
  const poly = [...edge(TEAR[0], TEAR[1], 3.4, 1), ...edge(TEAR[1], TEAR[2], 5.2, 2), ...edge(TEAR[2], TEAR[3], 3.8, 3), ...edge(TEAR[3], TEAR[0], 3.6, 4)].map(px)
  const path = c => { c.beginPath(); poly.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath() }
  q.fillStyle = '#000'; q.fillRect(0, 0, w, h); q.fillStyle = '#fff'; path(q); q.fill()
  // --- graphite
  const ink = K.canvas(w, h), k = ink.getContext('2d'), G = '24,21,20'
  const L = (a, b, wd = 1.1, al = .85, j = .5) => { const A = px(a), B = px(b), n = Math.max(2, Math.hypot(B[0] - A[0], B[1] - A[1]) / 26 | 0); for (let s = 0; s < 2; s++) { k.beginPath(); for (let i = 0; i <= n; i++) { const t = i / n, x = A[0] + (B[0] - A[0]) * t + (r() - .5) * j * ZS, y = A[1] + (B[1] - A[1]) * t + (r() - .5) * j * ZS; i ? k.lineTo(x, y) : k.moveTo(x, y) } k.strokeStyle = `rgba(${G},${al * (s ? .55 : .8)})`; k.lineWidth = wd * ZS * (s ? .6 : 1); k.lineCap = k.lineJoin = 'round'; k.stroke() } }
  const loc = (x, y) => { const [a, b] = toWorld([x, y]); return [a * 30 + 793, 470 - b * 30] } // tablet units -> ref px
  const LL = (a, b, ...o) => L(loc(...a), loc(...b), ...o)
  const rrect = (x0, y0, x1, y1, R, ...o) => { const pts = []; const arc = (cx, cy, s) => { for (let i = 0; i <= 8; i++) { const a = s + i / 8 * Math.PI / 2; pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]) } }; arc(x1 - R, y1 - R, 0); arc(x0 + R, y1 - R, Math.PI / 2); arc(x0 + R, y0 + R, Math.PI); arc(x1 - R, y0 + R, Math.PI * 1.5); pts.push(pts[0]); for (let i = 1; i < pts.length; i++) LL(pts[i - 1], pts[i], ...o) }
  const hatch = (x0, y0, x1, y1, gap, al, wd = .7, ang = .8) => { const H = y1 - y0; for (let x = x0 - H * ang; x < x1; x += gap * (.8 + r() * .4)) { let a = [x, y0], b = [x + H * ang, y1]; if (a[0] < x0) a = [x0, y0 + (x0 - x) / ang]; if (b[0] > x1) b = [x1, y0 + (x1 - x) / ang]; if (b[1] > a[1]) LL(a, b, wd, al * (.7 + r() * .5), .35) } }
  const W = TW / 2, H = TH / 2, w2 = W - BZ, h2 = H - BZ
  rrect(-W, -H, W, H, 1.15, 1.7, .95); rrect(-W + .16, -H + .16, W - .16, H - .16, 1, .8, .7); rrect(-w2, -h2, w2, h2, .35, 1.2, .9)
  hatch(-w2, h2 + .06, W, H - .2, .24, .42); hatch(-w2, -H + .2, W, -h2 - .06, .24, .42); hatch(-W + .2, -h2, -w2 - .06, h2, .24, .42)
  for (const [a, b] of [[[-W - 2, H], [-W + 1.8, H]], [[-W, H + 1], [-W, H - 1.6]], [[-W - 1.6, -H], [-W + 2.5, -H]], [[-W, -H - 1.1], [-W, -H + 1.8]], [[-W - .35, H + .5], [-W - .35, -H - .8]], [[-W - 1, H + .28], [W, H + .28]], [[-w2, H + .6], [-w2, H - 1.5]], [[-w2, -H - .8], [-w2, -H + 1.4]]]) LL(a, b, .55, .5, .4)
  rrect(-9.8, -1.5, 9.9, 4.2, .5, .8, .75); rrect(-9.8, -5.5, 9.9, -2, .5, .8, .75)
  for (let i = 0; i <= 4; i++) { const y = CH.y0 + i / 4 * (CH.y1 - CH.y0); LL([CH.x0 - .2, y], [CH.x1, y], .5, i ? .34 : .8) } for (let i = 0; i <= 8; i++) { const x = CH.x0 + i / 8 * (CH.x1 - CH.x0); LL([x, CH.y0], [x, CH.y1 + .2], .5, i ? .34 : .8) }
  // shading under the line
  for (let x = CH.x0; x < 3; x += .17 * (.7 + r() * .6)) { const at = v => { for (let i = 1; i < chart.length; i++) if (v <= chart[i][0]) { const [a, b] = [chart[i - 1], chart[i]]; return a[1] + (b[1] - a[1]) * (v - a[0]) / (b[0] - a[0]) } return 0 }; const t = at(x + .5) - .12; if (t > CH.y0 + .1) { const len = Math.min(1, (t - CH.y0) / 1.2); LL([x + .5, t], [x + .5 - (t - CH.y0) * .55, CH.y0], .6, .3 * (.6 + r() * .6) * len, .3) } }
  ;[[-2.7, 3.2], [-3.75, 1.9], [-4.8, 2.6]].forEach(([y, l], i) => { rrect(-9.1, y - .33, -8.44, y + .33, .08, .9, .85); hatch(-9.06, y - .3, -8.48, y + .3, .12, .5, .6); rrect(-7.9, y - .16, -7.9 + l * .95, y + .16, .06, .8, .8); hatch(-7.88, y - .14, -7.92 + l * .95, y + .14, .1, .45, .55) })
  const arrow = (a, c, b, hd) => { const pts = []; for (let i = 0; i <= 22; i++) { const t = i / 22; pts.push([(1 - t) ** 2 * a[0] + 2 * t * (1 - t) * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * t * (1 - t) * c[1] + t * t * b[1]]) } for (let i = 1; i < pts.length; i++) L(pts[i - 1], pts[i], 1 + i / 18, .8, .3); L(b, [b[0] + hd[0][0], b[1] + hd[0][1]], 1.7, .9, .3); L(b, [b[0] + hd[1][0], b[1] + hd[1][1]], 1.7, .9, .3) }
  arrow([1002, 221], [938, 224], [918, 281], [[2, -20], [17, -12]]); arrow([902, 738], [942, 742], [963, 695], [[-18, 9], [2, 20]])
  // logo, traced in graphite
  const lw = 3.0, lh = lw * logo.height / logo.width, m = K.canvas(logo.width, logo.height), mg = m.getContext('2d'); mg.drawImage(logo, 0, 0); mg.globalCompositeOperation = 'source-in'; mg.fillStyle = '#2a2624'; mg.fillRect(0, 0, m.width, m.height); mg.globalCompositeOperation = 'destination-out'; mg.strokeStyle = 'rgba(0,0,0,.5)'; mg.lineWidth = m.width / 260; for (let i = -m.height; i < m.width; i += m.width / 70) { mg.beginPath(); mg.moveTo(i, m.height); mg.lineTo(i + m.height * .9, 0); mg.stroke() }
  k.save(); const [lx, ly] = px(loc(-9.4, 5.75)); k.translate(lx, ly); k.rotate(-ANG); k.globalAlpha = .92; k.drawImage(m, 0, 0, lw * 30 * ZS, lh * 30 * ZS); k.restore()
  // tooth of the paper eats into the graphite
  const im = k.getImageData(0, 0, w, h), f = K.F.fibre(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4 + 3; if (im.data[i]) im.data[i] *= Math.min(1, .62 + .95 * f[(y % 1024) * 1024 + (x % 1024)]) } k.putImageData(im, 0, 0)
  g.globalCompositeOperation = 'multiply'; g.drawImage(ink, 0, 0); if (!dark) { g.globalAlpha = .75; g.drawImage(ink, 0, 0); g.globalAlpha = 1 } g.globalCompositeOperation = 'source-over'
  // exposed fibres along the tear
  path(g); g.save(); g.clip(); for (const [lwd, a] of [[13, .5], [7, .55], [3.5, .7]]) { path(g); g.strokeStyle = `rgba(255,250,240,${a})`; g.lineWidth = lwd * ZS * .42; g.stroke() } g.restore()
  return { map: K.tex(col), alpha: K.tex(al, false) }
}
export async function hero(scene, theme, name) {
  const dark = theme === 'dark', logo = await image('tex/logo-mark.png')
  scene.add(K.desk(theme))
  const t = K.tablet(TW, TH, ui(dark), { glow: dark ? .9 : 1.05, bezel: BZ, body: dark ? '#a39c95' : '#c9c6c2' }); t.position.set(...TC, .02); t.rotation.z = ANG; scene.add(t)
  const d = drawing(logo, dark), sw = X(BOX[2]) - X(BOX[0]), sh = Y(BOX[1]) - Y(BOX[3])
  const s = K.sheet(sw, sh, K.M.paper(d.map, 1.6, d.alpha), (u, v) => .05 + .59 * Math.pow(Math.min(1, u / .29), .8) + .1 * Math.max(0, u - .55) * Math.abs(v - .45) * 2, 110); s.position.set((X(BOX[0]) + X(BOX[2])) / 2, (Y(BOX[1]) + Y(BOX[3])) / 2, 0); scene.add(s)
  const c = K.clip(1.22); c.position.set(X(764), Y(252), .52); c.rotation.set(-.05, 0, .12); scene.add(c)
  const p = K.pencil(17.6); p.position.set(X(957), Y(814), .37); p.rotation.z = Math.atan2(Y(697) - Y(814), X(1484) - X(957)); scene.add(p)
  let exposure
  if (dark) {
    scene.environment = K.env('#cfd6e2', '#6f6a68', .16); scene.background = new THREE.Color('#000')
    scene.add(K.rect('#fff4ea', 330, 7, 7, [10, 38, 34], [11, 1, 0]))
    const band = (x, y, wd) => { const dx = 34, dy = 15; return [[x, y], [x + dx, y + dy], [x + dx + wd * .1, y + dy - wd * 1.5], [x + wd * .3, y - wd * .62]] }
    scene.add(K.blinds([58, 44, 42], 23, 1.4, '#ffcda2', 105000, [band(2, 9.6, 2.2), band(6, 7.6, 2.4), band(9, 4.4, 2.2), band(12, 1.8, 2)]))
    exposure = 1
  } else {
    scene.environment = K.env('#f6f8fc', '#f4f0ea', .8); scene.background = new THREE.Color('#fff')
    const band = (x, y, wd) => { const dx = 60, dy = 30; return [[x, y], [x + dx, y + dy], [x + dx, y + dy - wd], [x, y - wd]] }
    scene.add(K.blinds([58, 44, 52], 26, 3.2, '#fff6ea', 4700, [...Array(13)].map((_, i) => band(-30, -47 + i * 6.6, 4.9))))
    exposure = 1
  }
  const mobile = name === 'hero-mobil', aspect = mobile ? 887 / 790 : 2, cam = camera(mobile ? { cx: 9.6, cy: .6, w: 34, aspect } : { cx: 0, cy: 0, w: 52.87, aspect })
  // everything the page draws on top, in image pixels
  const overlay = pr => { const z = .56, at = pt => { const [x, y] = toWorld(pt); return pr(new THREE.Vector3(x, y, z)) }; const tear = [TEAR[1], TEAR[2]].map(([x, y]) => pr(new THREE.Vector3(X(x), Y(y), .64))); return { line: chart.map(at), base: [at([CH.x0, CH.y0]), at([CH.x1, CH.y0])], tear } }
  return { camera: cam, aspect, exposure, overlay }
}
