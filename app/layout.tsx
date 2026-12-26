import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { OG_IMAGE } from '@/lib/seo'
import { SITE } from '@/lib/site'
import './globals.css'

// Geist (OFL, app/fonts/Geist-OFL.txt), weight 400–700 from one variable file.
// The second file holds the letters ğ, ş and İ; unicode-range keeps the two apart.
const geist = localFont({ src: './fonts/Geist-latin.woff2', variable: '--font-geist', weight: '100 900', display: 'swap' })
const geistExt = localFont({
  src: './fonts/Geist-latin-ext.woff2',
  variable: '--font-geist-ext',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+0100-0130, U+0132-0151, U+0154-02BA, U+1E00-1E9F, U+20A0-20C0' }],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'TRMN Digital | Diyarbakır Yazılım Şirketi & Web Tasarım',
    template: '%s | TRMN Digital',
  },
  description:
    'Diyarbakır yazılım şirketi TRMN Digital; özel yazılım çözümleri, kurumsal web tasarımı, CRM ve otomasyon sistemleri sunar. İşletmenizi dijitalle büyütün.',
  authors: [{ name: 'TRMN Digital' }],
  creator: 'TRMN Digital',
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    siteName: 'TRMN Digital',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f5' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
}

// Runs before first paint, so there is no flash of the wrong theme.
const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`${geist.variable} ${geistExt.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
