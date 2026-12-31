import { expect, test, type Page } from '@playwright/test'

const panel = (page: Page) => page.getByRole('complementary', { name: 'Your security system' })
const total = (page: Page) => panel(page).locator('strong')
const camera = (page: Page, name: string) => page.getByRole('article').filter({ hasText: name })

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('loads the system from the design', async ({ page }) => {
  await expect(total(page)).toContainText('$187.89')
  await expect(page.getByRole('button', { name: /^Choose your cameras/ })).toHaveAttribute(
    'aria-expanded',
    'true',
  )
})

test('colors keep their own quantity, and a saved system survives a reload', async ({ page }) => {
  const cam = camera(page, 'Wyze Cam v4')
  await cam.getByText('Black').click()
  await cam.getByRole('button', { name: /^Add one/ }).click()
  await expect(panel(page).getByText('Wyze Cam v4, White')).toBeVisible()
  await expect(panel(page).getByText('Wyze Cam v4, Black')).toBeVisible()
  await expect(total(page)).toContainText('$215.87')

  await page.getByRole('button', { name: 'Save my system for later' }).click()
  await cam.getByRole('button', { name: /^Add one/ }).click()
  await expect(total(page)).toContainText('$243.85')

  await page.reload()
  await expect(total(page)).toContainText('$215.87')
  await expect(cam.getByRole('radio', { name: 'Black' })).toBeChecked()
})

test('start over brings back the default system for good', async ({ page }) => {
  await expect(page.getByRole('button', { name: 'Start over' })).toBeHidden()
  await panel(page).getByRole('button', { name: 'Add one Wyze Cam Pan v3' }).click()
  await page.getByRole('button', { name: 'Save my system for later' }).click()

  await page.getByRole('button', { name: 'Start over' }).click()
  await page.getByRole('button', { name: 'Yes, start over' }).click()
  await expect(total(page)).toContainText('$187.89')

  await page.reload()
  await expect(total(page)).toContainText('$187.89')
})

test('Next walks through all the steps', async ({ page }) => {
  for (const title of ['Choose your plan', 'Choose your sensors', 'Add extra protection']) {
    await page.getByRole('button', { name: `Next: ${title}` }).click()
    const header = page.getByRole('button', { name: new RegExp(`^${title}`) })
    await expect(header).toHaveAttribute('aria-expanded', 'true')
    await expect(header).toBeInViewport()
  }
})

test('dark mode is off by default and is remembered', async ({ page }) => {
  const html = page.locator('html')
  await expect(html).toHaveAttribute('data-theme', 'light')
  await page.getByRole('button', { name: 'Dark mode' }).click()
  await page.reload()
  await expect(html).toHaveAttribute('data-theme', 'dark')
})

test('the page never scrolls sideways', async ({ page }) => {
  const overflow = await page.evaluate('document.documentElement.scrollWidth - innerWidth')
  expect(overflow).toBeLessThanOrEqual(0)
})
