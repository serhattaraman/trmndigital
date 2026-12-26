// Security headers sent on every response.
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
]

// Sent only when the request reached the proxy (Traefik) over HTTPS, so local
// `next start` over plain HTTP is unaffected. No includeSubDomains/preload:
// other *.trmndigital.com hosts must not be forced onto HTTPS by this site.
// HSTS starts at 24h; raise gradually once HTTPS/cert renewal has proven stable.
const httpsOnlyHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=86400' },
  {
    // Does not restrict scripts/styles (Next.js uses inline bootstrap scripts);
    // it auto-upgrades any stray http:// subresource (e.g. a stored image URL)
    // so it can never cause mixed content, and locks down framing/forms/plugins.
    key: 'Content-Security-Policy',
    value: "upgrade-insecure-requests; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  },
]

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      // Any address other than the live one (a review subdomain) stays out of search engines.
      {
        source: '/:path*',
        missing: [{ type: 'host', value: '(www\\.)?trmndigital\\.com' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      // Photographs: give a replaced one a new name (see docs/trmn-digital-premium/ASSETS.md).
      { source: '/gorsel/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
      {
        source: '/:path*',
        has: [{ type: 'header', key: 'x-forwarded-proto', value: 'https' }],
        headers: httpsOnlyHeaders,
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 90], // 90: interface screenshots, where small text must stay sharp
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zmcjfiessliqbewgtfhw.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
}

module.exports = nextConfig
