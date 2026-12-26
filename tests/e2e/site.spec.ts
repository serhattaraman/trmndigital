import { expect, openAssistant, overflow, test } from './fixtures'

test('home page loads without errors', async ({ page, problems }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/^İşinize özel\s+yazılım$/)
  await expect(page.getByRole('slider', { name: /^Rapola/ })).toBeAttached()
  await page.waitForLoadState('networkidle')
  expect(problems).toEqual([])
})

test('theme follows the system, can be changed and is remembered', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-theme', 'dark')
  await page.getByRole('button', { name: /temayı değiştir/ }).click()
  await expect(html).toHaveAttribute('data-theme', 'light')
  await expect.poll(() => page.evaluate(() => localStorage.getItem('theme'))).toBe('light')
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'light')
})

test('each theme shows, and downloads, only its own photographs', async ({ page }) => {
  const files: string[] = []
  page.on('request', request => { if (request.url().includes('/gorsel/')) files.push(request.url()) })
  await page.emulateMedia({ colorScheme: 'light' })
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('img[data-themed=light]').first()).toBeVisible()
  await expect(page.locator('img[data-themed=dark]').first()).toBeHidden()
  expect(files.length).toBeGreaterThan(0)
  expect(files.filter(file => file.includes('-dark'))).toEqual([])
  await page.getByRole('button', { name: /temayı değiştir/ }).click()
  await expect(page.locator('img[data-themed=dark]').first()).toBeVisible()
  await expect.poll(() => files.some(file => file.includes('hero-dark'))).toBe(true)
})

test('the need picked on the homepage changes the flow and reaches the contact form', async ({ page, leads }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const box = page.getByRole('combobox', { name: /kolaylaştırmak istediğiniz iş/ })
  await expect(box).toHaveText('Teklif hazırlamayı')
  await box.focus()
  await page.keyboard.press('ArrowDown')
  await expect(box).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(box).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.type('evr')
  await page.keyboard.press('Enter')
  await expect(box).toHaveText('Evrak işlerini')
  await expect(page.getByText('azaltmak istiyorum')).toBeVisible()
  await expect(page.getByRole('list', { name: 'Evrak işlemleri: iş akışı' }).getByRole('listitem')).toHaveCount(4)
  await box.click()
  await page.getByRole('option', { name: 'Müşteri takibi' }).click()
  await expect(box).toHaveText('Müşteri takibini')
  await page.getByRole('link', { name: 'Bunu konuşalım' }).click()
  await expect(page).toHaveURL(/\/iletisim\?ihtiyac=musteri$/)
  await expect(page.getByLabel(/^Konu/)).toHaveValue('Müşteri takibi')
  await page.getByLabel('Ad soyad').fill('Test Kullanıcı')
  await page.getByLabel('Telefon').fill('0555 000 00 00')
  await page.getByLabel('Projeniz', { exact: true }).fill('Deneme')
  await page.getByRole('button', { name: 'Mesajı gönder' }).click()
  await expect(page).toHaveURL(/\/tesekkurler$/)
  expect(leads[0]).toMatchObject({ service: 'Müşteri takibi' })
})

test('before and after: keys, drag, buttons and project steps', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projeler', { waitUntil: 'networkidle' })
  const handle = page.getByRole('slider')
  const value = async () => Number(await handle.getAttribute('aria-valuenow'))
  await handle.focus()
  await page.keyboard.press('ArrowRight')
  expect(await value()).toBe(55)
  await page.keyboard.press('Home')
  expect(await value()).toBe(0)
  await page.getByRole('button', { name: 'Önce', exact: true }).click()
  expect(await value()).toBe(100)
  await page.keyboard.press('Tab')
  await page.getByRole('button', { name: 'Sonra', exact: true }).click()
  expect(await value()).toBe(0)
  await page.getByRole('group', { name: /önce ve sonra$/ }).first().scrollIntoViewIfNeeded()
  const area = (await page.getByRole('group', { name: 'Rapola: önce ve sonra' }).boundingBox())!
  await page.mouse.move(area.x + area.width * 0.5, area.y + area.height * 0.6)
  await page.mouse.down()
  await page.mouse.move(area.x + area.width * 0.25, area.y + area.height * 0.6, { steps: 4 })
  await page.mouse.up()
  expect(await value()).toBe(25)
  await expect(page.getByText('01 / 10')).toBeVisible()
  await page.getByRole('button', { name: /^Sonraki proje/ }).click()
  await expect(page.getByText('02 / 10')).toBeVisible()
  await expect(page.getByRole('slider', { name: /^BestJobsGermany/ })).toBeVisible()
  await page.getByRole('button', { name: 'Önceki proje' }).click()
  await expect(page.getByRole('slider', { name: /^Rapola/ })).toBeVisible()
})

test('services menu works with the keyboard', async ({ page, browserName }) => {
  await page.goto('/')
  const trigger = page.getByRole('button', { name: 'Hizmetler' })
  const link = page.locator('#hizmet-menusu').getByRole('link', { name: /^Özel yazılım/ })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded', 'true')
  await expect(link).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(link).toBeHidden()
  await expect(trigger).toBeFocused()
  await page.keyboard.press('Enter')
  // Safari skips links on Tab unless the user turns that on in its settings.
  if (browserName === 'webkit') await link.focus()
  else await page.keyboard.press('Tab')
  await expect(link).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/hizmetler\/ozel-yazilim$/)
  await expect(page.locator('#hizmet-menusu')).toBeHidden()
})

test('services menu works with the mouse', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Hizmetler' }).click()
  await page.locator('#hizmet-menusu').getByRole('link', { name: /Google Ads/ }).click()
  await expect(page).toHaveURL(/\/google-ads$/)
})

test('services menu opened by hovering closes with Escape', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Hizmetler' }).hover()
  await expect(page.locator('#hizmet-menusu')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('#hizmet-menusu')).toBeHidden()
})

test.describe('tablet', () => {
  test.use({ viewport: { width: 1180, height: 820 }, hasTouch: true })

  test('services menu closes on a second tap and on a tap outside', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const trigger = page.getByRole('button', { name: 'Hizmetler' })
    const panel = page.locator('#hizmet-menusu')
    await trigger.tap()
    await expect(panel).toBeVisible()
    await trigger.tap()
    await expect(panel).toBeHidden()
    await trigger.tap()
    await expect(panel).toBeVisible()
    await page.touchscreen.tap(60, 780)
    await expect(panel).toBeHidden()
  })

  test('rotating with the menu open does not lock the page', async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 1180 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('button', { name: 'Menüyü aç' }).tap()
    await expect(page.getByRole('dialog', { name: 'Menü' })).toBeVisible()
    await page.setViewportSize({ width: 1180, height: 820 })
    await expect(page.locator('dialog[open]')).toHaveCount(0)
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY)).not.toBe('hidden')
  })
})

test.describe('phone', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('menu traps focus, closes with Escape and navigates', async ({ page }) => {
    // The button works once React has started; a key pressed earlier is lost.
    await page.goto('/', { waitUntil: 'networkidle' })
    const open = page.getByRole('button', { name: 'Menüyü aç' })
    // Safari does not focus a button on click, so open it from the keyboard.
    await open.focus()
    await page.keyboard.press('Enter')
    const menu = page.getByRole('dialog', { name: 'Menü' })
    await expect(menu).toBeVisible()
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).overflow)).toBe('hidden')
    await page.keyboard.press('Escape')
    await expect(menu).toBeHidden()
    await expect(open).toBeFocused()
    await open.click()
    await menu.getByRole('link', { name: 'Projeler' }).click()
    await expect(page).toHaveURL(/\/projeler$/)
    await expect(menu).toBeHidden()
  })

  for (const path of ['/', '/projeler', '/teklif-al', '/kurumsal-web-tasarim', '/surec']) {
    test(`${path} does not scroll sideways`, async ({ page }) => {
      await page.goto(path)
      for (const width of [320, 390, 430]) {
        await page.setViewportSize({ width, height: 800 })
        expect(await overflow(page), `${width}px`).toBeLessThanOrEqual(0)
      }
    })
  }
})

test('project filter updates the list and the address', async ({ page }) => {
  await page.goto('/projeler')
  const tiles = page.locator('main article')
  const all = await tiles.count()
  await page.getByRole('button', { name: /^Web Siteleri/ }).click()
  await expect(page).toHaveURL(/kategori=Web/)
  await expect.poll(() => tiles.count()).toBeLessThan(all)
  const filtered = await tiles.count()
  await page.reload()
  await expect(tiles).toHaveCount(filtered)
  await page.getByRole('button', { name: /^Tümü/ }).click()
  await expect(tiles).toHaveCount(all)
  // "Projeler" in the menu clears the filter along with the address.
  await page.getByRole('button', { name: /^Web Siteleri/ }).click()
  await expect(tiles).toHaveCount(filtered)
  await page.getByRole('navigation', { name: 'Ana menü' }).getByRole('link', { name: 'Projeler' }).click()
  await expect(page).toHaveURL(/\/projeler$/)
  await expect(tiles).toHaveCount(all)
})

test('project page opens, steps through and closes the image viewer', async ({ page, problems }) => {
  await page.goto('/projeler')
  await page.locator('main article').first().getByRole('link').click()
  await expect(page.getByRole('heading', { name: 'Sorun' })).toBeVisible()
  const first = page.getByRole('button', { name: /^Büyüt/ }).first()
  await first.focus()
  await page.keyboard.press('Enter')
  const viewer = page.getByRole('dialog', { name: 'Ekran görüntüleri' })
  await expect(viewer.getByText(/^1 \/ \d+$/)).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(viewer.getByText(/^2 \/ \d+$/)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(viewer).toBeHidden()
  await expect(first).toBeFocused()
  expect(problems).toEqual([])
})

test('blog search and empty state', async ({ page }) => {
  await page.goto('/blog', { waitUntil: 'networkidle' })
  await page.getByLabel('Yazılarda ara').fill('REKLAM')
  await expect(page.locator('main li h2')).toHaveCount(1)
  await page.getByLabel('Yazılarda ara').fill('zzzz')
  await page.getByRole('button', { name: 'Aramayı temizle' }).click()
  await expect(page.locator('main li h2')).toHaveCount(8)
})

test('contact form validates, sends once and thanks', async ({ page, leads }) => {
  await page.goto('/iletisim')
  const send = page.getByRole('button', { name: 'Mesajı gönder' })
  await send.click()
  await expect(page.getByLabel('Ad soyad')).toBeFocused()
  await expect(page.getByText('Lütfen geçerli bir telefon numarası yazın.')).toBeVisible()
  expect(leads).toHaveLength(0)
  await page.getByLabel('Ad soyad').fill('Test Kullanıcı')
  await page.getByLabel('Telefon').fill('0555 000 00 00')
  await page.getByLabel('Projeniz', { exact: true }).fill('Deneme mesajı')
  await send.dblclick()
  await expect(page).toHaveURL(/\/tesekkurler$/)
  expect(leads).toHaveLength(1)
  expect(leads[0]).toMatchObject({ name: 'Test Kullanıcı', phone: '0555 000 00 00', description: 'Deneme mesajı', source: 'İletişim Formu', honeypot: '' })
})

test('quote form reports a server failure and keeps the answers', async ({ page }) => {
  await page.goto('/teklif-al')
  await page.route('**/api/lead', route => route.fulfill({ status: 502, json: { error: 'Talebiniz iletilemedi.' } }))
  await page.getByLabel('Ad soyad').fill('Test Kullanıcı')
  await page.getByLabel('Telefon').fill('05550000000')
  await page.getByLabel(/^Firma/).fill('Örnek AŞ')
  await page.getByLabel('Projeniz', { exact: true }).fill('Panel')
  await page.getByLabel(/^Bütçe/).selectOption('Belirlemedim')
  const request = page.waitForRequest('**/api/lead')
  await page.getByRole('button', { name: 'Teklif iste' }).click()
  expect((await request).postDataJSON()).toMatchObject({ description: 'Firma: Örnek AŞ\n\nPanel', budget: 'Belirlemedim', source: 'Proje Başlat Formu' })
  await expect(page.getByText('Talebiniz iletilemedi.')).toBeVisible()
  await expect(page.getByLabel('Projeniz', { exact: true })).toHaveValue('Panel')
})

test('assistant collects answers, stores no contact details and survives a reload', async ({ page, leads, rows }) => {
  await page.goto('/surec')
  await openAssistant(page)
  const chat = page.getByRole('dialog', { name: 'Proje asistanı' })
  await chat.getByRole('button', { name: 'Özel yazılım' }).click()
  await page.reload()
  await openAssistant(page)
  await chat.getByLabel(/İhtiyacınızı/).fill('Stok takibi')
  await chat.getByRole('button', { name: 'Devam et' }).click()
  await chat.getByRole('button', { name: 'İç sistemi düzenlemek' }).click()
  await chat.getByRole('button', { name: 'Henüz net değil' }).click()
  await chat.getByRole('button', { name: 'Bu ay' }).click()
  await chat.getByLabel('Ad soyad').fill('Test Kullanıcı')
  await chat.getByLabel('Telefon').fill('05550000000')
  await chat.getByRole('button', { name: 'Talebi gönder' }).click()
  await expect(chat.getByText('Talebiniz alındı.')).toBeVisible()
  expect(leads[0]).toMatchObject({ source: 'Chatbot', service: 'Özel yazılım', description: 'Stok takibi', timeline: 'Bu ay' })
  expect(rows[0]).toMatchObject({ full_name: 'Test Kullanıcı', phone: '05550000000', project_type: 'Özel yazılım', project_goal: 'İç sistemi düzenlemek', source: 'Chatbot' })
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toMatch(/Test Kullanıcı|0555/)
  await page.keyboard.press('Escape')
  await expect(chat).toBeHidden()
  // A sent request must not look unsent when the panel is opened again.
  await openAssistant(page)
  await expect(chat.getByText('Ne yaptırmak istiyorsunuz?')).toBeVisible()
  await expect(chat.getByRole('button', { name: 'Özel yazılım' })).toBeVisible()
})

test('unknown addresses return a helpful 404', async ({ page }) => {
  for (const path of ['/olmayan-sayfa', '/hizmetler/olmayan', '/projeler/olmayan', '/blog/olmayan']) {
    const response = await page.goto(path)
    expect(response?.status(), path).toBe(404)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Bu sayfa bulunamadı')
  }
})

test('admin panel requires a session', async ({ page }) => {
  for (const path of ['/admin', '/admin/projeler', '/admin/projeler/yeni', '/admin/projeler/1']) {
    await page.goto(path)
    await expect(page).toHaveURL(/\/admin\/login$/)
  }
  await expect(page.getByRole('navigation')).toHaveCount(0)
})

test('login explains when the account has no access to the panel', async ({ page }) => {
  // Nothing here reaches Supabase: the sign-in answer is made up, and the
  // access check goes to our server without the made-up session cookie.
  const user = { id: '00000000-0000-0000-0000-000000000000', aud: 'authenticated', email: 'kisi@example.com', app_metadata: {}, user_metadata: {}, created_at: '2026-01-01T00:00:00Z' }
  await page.route(/\.supabase\.co\/auth\/v1\/token/, route => route.fulfill({
    headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
    json: { access_token: 'x.e30.x', token_type: 'bearer', expires_in: 3600, expires_at: Math.floor(Date.now() / 1000) + 3600, refresh_token: 'x', user },
  }))
  await page.route('**/admin', route => {
    const headers = { ...route.request().headers() }
    delete headers.cookie
    return route.continue({ headers })
  })
  await page.goto('/admin/login', { waitUntil: 'networkidle' })
  await page.getByLabel('E-posta').fill('kisi@example.com')
  await page.getByLabel('Şifre').fill('ornek')
  await page.getByRole('button', { name: 'Giriş Yap' }).click()
  await expect(page.getByText('Bu hesabın yönetim yetkisi yok.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Giriş Yap' })).toBeEnabled()
})
