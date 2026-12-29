import { defineConfig, devices } from '@playwright/test'

const PORT = 4173

// Chromium runs by default. ALL_BROWSERS=1 adds the rest, after `npx playwright install firefox webkit`.
const extraBrowsers = process.env.ALL_BROWSERS
  ? [
      { name: 'firefox', use: devices['Desktop Firefox'] },
      { name: 'webkit', use: devices['Desktop Safari'] },
    ]
  : []

export default defineConfig({
  testDir: 'tests',
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [{ name: 'chromium', use: devices['Desktop Chrome'] }, ...extraBrowsers],
  // Tests run against the prerendered production build, with production security headers.
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    port: PORT,
    timeout: 180_000,
  },
})
