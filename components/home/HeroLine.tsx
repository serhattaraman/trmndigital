import styles from './Hero.module.css'

type Point = [number, number]
// Where the chart lies in each photograph, projected by the renderer from the
// same 3D points on paper and on glass (tools/studio, hero-*.json).
const SHAPES: Record<'wide' | 'tall', { w: number; h: number; line: Point[]; base: [Point, Point]; tear: [Point, Point] }> = {
  wide: { w: 2720, h: 1360, line: [[1496, 771], [1648, 691], [1714, 690], [1829, 617], [1959, 629], [2043, 581], [2086, 580], [2187, 523], [2290, 513], [2403, 438]], base: [[1497, 781], [2435, 662]], tear: [[2018, 154], [1720, 1165]] },
  tall: { w: 1200, h: 1069, line: [[352, 618.5], [457, 563.5], [502, 562.5], [581, 512.5], [671, 520.5], [728.5, 488], [758, 487], [828, 448], [899, 441], [976.5, 389.5]], base: [[353, 625], [997.5, 543.5]], tear: [[714, 194.5], [503, 889]] },
}
const DRAW = 1.9 // seconds, as in Hero.module.css

/** A pencil line that crosses the torn edge and goes on as a red line on the screen. Drawn once. */
export function HeroLine({ shape }: { shape: 'wide' | 'tall' }) {
  const { w, h, line, base, tear: [a, b] } = SHAPES[shape]
  const at = (y: number) => a[0] + ((y - a[1]) / (b[1] - a[1])) * (b[0] - a[0])
  const d = `M${line.map(p => p.join(' ')).join('L')}`
  const slope = (base[1][1] - base[0][1]) / (base[1][0] - base[0][0])
  const floor = ([x]: Point): Point => [x, Math.round(base[0][1] + (x - base[0][0]) * slope)]
  const last = line[line.length - 1]
  const lengths = line.map((p, i) => (i ? Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0))
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0)
  const total = sum(lengths)
  const nodes = line.map((p, i) => ({ p, delay: 0.35 + (sum(lengths.slice(0, i + 1)) / total) * DRAW, paper: p[0] < at(p[1]) }))
  const unit = h / 1360
  const scale = shape === 'wide' ? 1 : 1.12

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`${styles.line} ${styles[shape]}`} aria-hidden>
      <defs>
        <clipPath id={`kagit-${shape}`}><path d={`M0 0H${at(0)}L${at(h)} ${h}H0Z`} /></clipPath>
        <clipPath id={`ekran-${shape}`}><path d={`M${w} 0H${at(0)}L${at(h)} ${h}H${w}Z`} /></clipPath>
        <linearGradient id={`alan-${shape}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e52b32" stopOpacity=".42" /><stop offset="1" stopColor="#e52b32" stopOpacity=".04" /></linearGradient>
      </defs>
      <g clipPath={`url(#ekran-${shape})`}>
        <path className={styles.area} d={`${d}L${floor(last).join(' ')}L${floor(line[0]).join(' ')}Z`} fill={`url(#alan-${shape})`} />
        <path className={styles.ink} d={d} pathLength={1} strokeWidth={7.5 * unit * scale} />
      </g>
      <g clipPath={`url(#kagit-${shape})`}>
        <path className={styles.pencil} d={d} pathLength={1} strokeWidth={5.2 * unit * scale} />
        <path className={styles.pencil} d={d} pathLength={1} strokeWidth={2.2 * unit * scale} transform={`translate(${1.6 * unit} ${3.4 * unit})`} />
      </g>
      {nodes.map(({ p, delay, paper }) => (
        <circle key={p[0]} cx={p[0]} cy={p[1]} r={(paper ? 9 : 10.5) * unit * scale} strokeWidth={(paper ? 4 : 5.5) * unit * scale} className={paper ? styles.dot : styles.node} style={{ animationDelay: `${delay.toFixed(2)}s` }} />
      ))}
    </svg>
  )
}
