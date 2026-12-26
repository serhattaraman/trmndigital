import AxeBuilder from '@axe-core/playwright'
import { allPaths, expect, openAssistant, overflow, test } from './fixtures'

const WIDTHS = [320, 360, 390, 430, 768, 959, 1024, 1366, 1440, 1920, 2560, 3440]

test('every page: status, one h1, unique title, canonical, no errors', async ({ page, problems }) => {
  test.setTimeout(120_000)
  const titles = new Map<string, string>()
  const paths = await allPaths(page)
  expect(paths.length).toBeGreaterThan(40)
  for (const path of paths) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(200)
    await expect(page.locator('h1'), path).toHaveCount(1)
    const title = await page.title()
    expect(titles.get(title), `${path} shares its title`).toBeUndefined()
    titles.set(title, path)
    expect(title.match(/TRMN (Digital|Dijital)/g)?.length ?? 0, title).toBeLessThanOrEqual(1)
    const canonical = await page.locator('link[rel=canonical]').getAttribute('href')
    expect(canonical?.replace(/\/$/, ''), path).toBe(`https://trmndigital.com${path === '/hizmetler/is-takip' ? '/hizmetler/is-takip-raporlama' : path === '/' ? '' : path}`)
    expect(await page.locator('meta[property="og:image"]').count(), path).toBeGreaterThan(0)
    const levels = await page.locator('h1,h2,h3,h4').evaluateAll(els => els.map(el => Number(el.tagName[1])))
    levels.forEach((level, i) => expect(level - (levels[i - 1] ?? 0), `${path} heading ${i}`).toBeLessThanOrEqual(1))
    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) expect(() => JSON.parse(json)).not.toThrow()
  }
  expect(problems).toEqual([])
})

// Split so that the parts run side by side.
for (let part = 0; part < 4; part++) {
  test(`no sideways scroll at any width (${part + 1}/4)`, async ({ page }) => {
    test.setTimeout(120_000)
    const paths = (await allPaths(page)).filter((_, i) => i % 4 === part)
    for (const path of paths) {
      await page.goto(path)
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 })
        expect(await overflow(page), `${path} at ${width}px`).toBeLessThanOrEqual(0)
      }
    }
  })
}

const TEMPLATES = ['/', '/hizmetler', '/hizmetler/ozel-yazilim', '/hizmetler/yapay-zeka', '/hizmetler/crm-erp', '/projeler', '/projeler/rapola-aday-takip-egitim-yonetim-platformu', '/google-ads', '/kurumsal-web-sitesi', '/is-takip-sistemi', '/surec', '/sss', '/blog', '/blog/dogru-web-tasarim-ajansi-nasil-secilir', '/iletisim', '/teklif-al', '/kvkk', '/admin/login']
for (const theme of ['light', 'dark'] as const) {
  for (const width of [390, 1280]) {
    test(`accessibility rules, ${theme}, ${width}px`, async ({ page }) => {
      test.setTimeout(120_000)
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 900 })
      for (const path of TEMPLATES) {
        await page.goto(path)
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze()
        expect(violations.map(v => `${path} ${v.id}: ${v.nodes[0].target}`)).toEqual([])
      }
    })
  }
}

test('open menu, assistant and image viewer pass the accessibility rules', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  const check = async () => expect((await new AxeBuilder({ page }).analyze()).violations.map(v => `${v.id}: ${v.nodes[0].target}`)).toEqual([])
  await page.goto('/surec')
  await openAssistant(page)
  await expect(page.getByRole('dialog', { name: 'Proje asistanı' })).toBeVisible()
  await check()
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Menüyü aç' }).click()
  await check()
  await page.goto('/projeler/rapola-aday-takip-egitim-yonetim-platformu')
  await page.getByRole('button', { name: /^Büyüt/ }).first().click()
  await check()
})

test('APIs refuse anonymous and malformed requests', async ({ request, baseURL }) => {
  expect((await request.post('/api/projeler', { data: {} })).status()).toBe(401)
  expect((await request.put('/api/projeler/1', { data: {} })).status()).toBe(401)
  expect((await request.delete('/api/projeler/1')).status()).toBe(401)
  expect((await request.post('/api/upload', { multipart: { file: { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('x') } } })).status()).toBe(401)
  // None of these is a complete lead, so nothing can be forwarded.
  expect((await request.post('/api/lead', { data: {} })).status()).toBe(403)
  expect((await request.post('/api/lead', { data: { name: '' }, headers: { origin: baseURL! } })).status()).toBe(400)
})

test('security headers, robots and sitemap', async ({ request }) => {
  const plain = (await request.get('/')).headers()
  expect(plain).toMatchObject({ 'x-content-type-options': 'nosniff', 'x-frame-options': 'SAMEORIGIN' })
  const https = (await request.get('/', { headers: { 'x-forwarded-proto': 'https' } })).headers()
  expect(https['strict-transport-security']).toContain('max-age=')
  expect(https['content-security-policy']).toContain("frame-ancestors 'self'")
  const robots = await (await request.get('/robots.txt')).text()
  for (const path of ['/admin/', '/api/', '/tesekkurler']) expect(robots).toContain(`Disallow: ${path}`)
  expect((await request.get('/og-image.png')).status()).toBe(200)
})
