import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const VIEWPORTS = [
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
] as const

const NAV = [
  ['About', 'about'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
] as const

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

for (const [width, height] of VIEWPORTS) {
  test(`fits and is accessible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')

    expect(await overflow(page)).toBe(0)
    for (const [label] of NAV) {
      await expect(page.getByRole('navigation').getByRole('link', { name: label })).toBeInViewport({ ratio: 1 })
    }
    const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((n) => n.html).join(' ')}`)).toEqual([])
  })
}

test('loads without console errors, failed requests or CSP violations', async ({ page }) => {
  const problems: string[] = []
  page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()))
  page.on('pageerror', (e) => problems.push(e.message))
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`))
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(problems).toEqual([])
})

test('loads nothing from third parties', async ({ page, baseURL }) => {
  const hosts = new Set<string>()
  page.on('request', (r) => hosts.add(new URL(r.url()).origin))
  await page.goto('/', { waitUntil: 'networkidle' })
  expect([...hosts]).toEqual([baseURL])
})

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('all content and links are available', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1, name: 'Favour Ogabi' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 2 })).toHaveCount(6)
    await expect(page.getByText('Urban Dwelling Series')).toBeVisible()
    await expect(page.getByRole('link', { name: 'Send an email' })).toBeVisible()
  })
})

for (const [width, height] of [[390, 844], [1920, 1080], [2560, 1440]]) {
  for (const [label, id] of NAV) {
    test(`nav link "${label}" reaches its section and marks it current at ${width}x${height}`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.goto('/')
      const link = page.getByRole('navigation').getByRole('link', { name: label })
      await link.click()
      await expect(page).toHaveURL(new RegExp(`#${id}$`))
      await expect(page.locator(`#${id}`).getByRole('heading', { level: 2 })).toBeInViewport()
      await expect(link).toHaveAttribute('aria-current', 'location')
      await expect(page.locator('nav [aria-current]')).toHaveCount(1)
    })
  }
}

test('direct section URLs and browser history work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#projects')
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport()
  await page.getByRole('navigation').getByRole('link', { name: 'About' }).click()
  await expect(page.getByRole('heading', { name: 'About' })).toBeInViewport()
  await page.goBack()
  await expect(page.getByRole('heading', { name: 'Selected projects' })).toBeInViewport()
  await page.goForward()
  await expect(page.getByRole('heading', { name: 'About' })).toBeInViewport()
})

test('keyboard users can skip to content and always see where focus is', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', 'Safari does not tab to links by default')
  await page.goto('/')
  await page.keyboard.press('Tab')
  const skip = page.getByRole('link', { name: 'Skip to content' })
  await expect(skip).toBeFocused()
  await expect(skip).toBeInViewport()

  // Pixels just outside the element must change on focus, whatever colour the surface is.
  const total = await page.getByRole('link').count()
  for (let i = 1; i < total; i++) {
    await page.keyboard.press('Tab')
    const focused = page.locator(':focus')
    await expect(focused).toBeInViewport()
    const box = (await focused.boundingBox())!
    const clip = { x: Math.max(0, box.x - 8), y: box.y + box.height / 2, width: 7, height: 1 }
    const withRing = await page.screenshot({ clip })
    await focused.evaluate((el) => (el.style.cssText = 'outline: none; box-shadow: none'))
    const withoutRing = await page.screenshot({ clip })
    await focused.evaluate((el) => el.removeAttribute('style'))
    expect(withRing.equals(withoutRing), `focus ring on "${await focused.innerText()}"`).toBe(false)
  }

  await skip.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})

test('every internal link has a target, and external links are protected', async ({ page }) => {
  await page.goto('/')
  for (const link of await page.getByRole('link').all()) {
    const href = await link.getAttribute('href')
    if (href?.startsWith('#')) await expect(page.locator(href)).toHaveCount(1)
    else if (href?.startsWith('http')) await expect(link).toHaveAttribute('rel', /noopener/)
    else expect(href).toMatch(/^mailto:[^@\s]+@[^@\s]+\.[^@\s]+$/)
  }
})

test('nothing animates when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
})

test('page reflows with text at 200%', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.evaluate(() => (document.documentElement.style.fontSize = '200%'))
  expect(await overflow(page)).toBe(0)
})

test('files referenced by metadata exist', async ({ page, request }) => {
  await page.goto('/')
  const urls = await page
    .locator('meta[property="og:image"], meta[name="twitter:image"], link[rel="icon"], link[rel="apple-touch-icon"]')
    .evaluateAll((els) => els.map((el) => el.getAttribute('content') ?? el.getAttribute('href') ?? ''))
  expect(urls).toHaveLength(4)
  for (const url of [...urls, '/robots.txt', '/sitemap.xml']) {
    const path = new URL(url, page.url()).pathname
    expect((await request.get(path)).status(), path).toBe(200)
  }
  const jsonLd = await page.locator('script[type="application/ld+json"]').textContent()
  const mailto = await page.getByRole('link', { name: 'Send an email' }).getAttribute('href')
  expect(JSON.parse(jsonLd ?? '')).toMatchObject({
    '@type': 'Person',
    name: 'Favour Ogabi',
    email: mailto?.replace('mailto:', ''),
  })
})

test('unknown addresses get a styled 404 page', async ({ page }) => {
  const response = await page.goto('/404.html')
  expect(response?.ok()).toBe(true)
  await expect(page.getByRole('heading', { name: 'This page does not exist' })).toBeVisible()
  const { violations } = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()
  expect(violations).toEqual([])
  await page.getByRole('link', { name: 'Go to the homepage' }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Favour Ogabi' })).toBeVisible()
})
