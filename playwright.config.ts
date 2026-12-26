import { defineConfig, devices } from '@playwright/test'

// Runs against a production build (`npm run build` first). An already running
// server on the port is reused. No test may reach Telegram or write to
// Supabase: see tests/e2e/fixtures.ts.
const PORT = Number(process.env.PORT ?? 3300)
const everywhere = /site\.spec\.ts/

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 6,
  timeout: 45_000,
  reporter: [['list']],
  use: { baseURL: process.env.BASE_URL ?? `http://localhost:${PORT}`, locale: 'tr-TR' },
  webServer: process.env.BASE_URL ? undefined : {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/robots.txt`,
    reuseExistingServer: true,
    env: { TELEGRAM_BOT_TOKEN: '', TELEGRAM_CHAT_ID: '' },
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] }, testMatch: everywhere },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, testMatch: everywhere },
  ],
})
