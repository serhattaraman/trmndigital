const PATHS = { out: 'M1.5 10.500 10.500 1.500M3 1.500h7.500V9', down: 'M6 1v10M1.800 6.800 6 11l4.200-4.200', right: 'M1 6h10M6.800 1.800 11 6l-4.200 4.200', left: 'M11 6H1M5.200 1.800 1 6l4.200 4.200' }

export function Arrow({ to }: { to: keyof typeof PATHS }) {
  return <svg viewBox="0 0 12 12" aria-hidden className={`arrow arrow-${to}`}><path d={PATHS[to]} /></svg>
}
