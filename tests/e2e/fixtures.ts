import { expect, test as base, type Page } from '@playwright/test'

export { expect }

export type Lead = Record<string, unknown>
type Fixtures = {
  /** Lead requests the page tried to send. They are answered here, never by the server. */
  leads: Lead[]
  /** Rows the page tried to insert into Supabase. */
  rows: Lead[]
  /** Console errors, page errors and failed same-site requests. */
  problems: string[]
}

export const test = base.extend<Fixtures>({
  leads: [async ({ context }, provide) => {
    const sent: Lead[] = []
    await context.route('**/api/lead', route => {
      sent.push(route.request().postDataJSON())
      return route.fulfill({ json: { success: true } })
    })
    await provide(sent)
  }, { auto: true }],
  rows: [async ({ context }, provide) => {
    const inserted: Lead[] = []
    await context.route(/\.supabase\.co\/(rest|auth)\//, route => {
      if (route.request().method() === 'POST') inserted.push(...[route.request().postDataJSON()].flat())
      return route.fulfill({ status: 201, body: '', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } })
    })
    await provide(inserted)
  }, { auto: true }],
  problems: async ({ page, baseURL }, provide) => {
    const found: string[] = []
    page.on('console', message => { if (message.type() === 'error') found.push(`console: ${message.text()}`) })
    page.on('pageerror', error => found.push(`page: ${error.message}`))
    page.on('response', response => { if (response.status() >= 400 && response.url().startsWith(baseURL!)) found.push(`${response.status()} ${response.url()}`) })
    await provide(found)
  },
})

/** The dock appears once the visitor has scrolled. */
export async function openAssistant(page: Page) {
  await page.evaluate(() => scrollTo(0, 600))
  await page.getByRole('button', { name: 'Proje asistanı' }).click()
}

export const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

/** Every public address, from the sitemap plus the pages it leaves out. */
export async function allPaths(page: Page): Promise<string[]> {
  const xml = await (await page.request.get('/sitemap.xml')).text()
  const paths = [...xml.matchAll(/<loc>https:\/\/trmndigital\.com([^<]*)<\/loc>/g)].map(m => m[1] || '/')
  return [...paths, '/hizmetler/is-takip', '/kvkk', '/gizlilik-politikasi', '/tesekkurler']
}
