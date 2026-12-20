// Client IP detection behind a trusted reverse proxy.
//
// On TRMN Cloud requests arrive through Coolify's Traefik, which appends the
// connecting peer's address to X-Forwarded-For. A client can prepend arbitrary
// values to that header, so only the entry added by our own proxy is trusted:
// counting from the right, TRUSTED_PROXY_HOPS entries (default 1 = Traefik).
// If another proxy/CDN is placed in front later, raise TRUSTED_PROXY_HOPS.

export function getClientIp(headers: Headers): string {
  const hopsEnv = Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? '1', 10)
  const hops = Number.isFinite(hopsEnv) && hopsEnv >= 0 ? hopsEnv : 1

  if (hops > 0) {
    const xff = headers.get('x-forwarded-for')
    if (xff) {
      const chain = xff.split(',').map(s => s.trim()).filter(Boolean)
      const candidate = chain[Math.max(0, chain.length - hops)]
      if (candidate && isPlausibleIp(candidate)) return normalize(candidate)
    }
    const real = headers.get('x-real-ip')?.trim()
    if (real && isPlausibleIp(real)) return normalize(real)
  }
  // No trustworthy source: all such requests share one bucket (fails closed).
  return 'unknown'
}

function isPlausibleIp(s: string): boolean {
  return /^[0-9a-fA-F:.]{2,45}$/.test(s)
}

function normalize(ip: string): string {
  // IPv4-mapped IPv6 (::ffff:1.2.3.4) -> 1.2.3.4
  const m = ip.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i)
  if (m) return m[1]
  // Group IPv6 clients by /64 so one host cannot rotate through its subnet.
  if (ip.includes(':')) {
    const parts = ip.split(':')
    if (parts.length >= 4 && !ip.includes('::')) return parts.slice(0, 4).join(':') + '::/64'
  }
  return ip
}
