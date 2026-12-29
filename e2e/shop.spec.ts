import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => window.localStorage.clear())
  await page.reload()
})

test('add to cart updates the summary', async ({ page }) => {
  await expect(page.getByTestId('cart-count')).toHaveText('0 шт.')

  await page.getByTestId('add-1').click()

  await expect(page.getByTestId('cart-count')).toHaveText('1 шт.')
  await expect(page.getByTestId('cart-total')).toHaveText('$109.95')
})

test('change quantity and remove items in the flyout', async ({ page }) => {
  await page.getByTestId('add-1').click()
  await page.getByTestId('cart-flyout-toggle').click()

  await page.getByTestId('increment-1').click()
  await expect(page.getByTestId('qty-1')).toHaveText('2')

  await page.getByTestId('decrement-1').click()
  await expect(page.getByTestId('qty-1')).toHaveText('1')

  await page.getByTestId('remove-1').click()
  await expect(page.getByTestId('cart-empty')).toBeVisible()
})

test('cart persists across navigation and reload', async ({ page }) => {
  await page.getByTestId('add-1').click()
  await expect(page.getByTestId('cart-count')).toHaveText('1 шт.')

  await page.getByTestId('nav-about').click()
  await expect(page.getByRole('heading', { name: 'О магазине' })).toBeVisible()
  await expect(page.getByTestId('cart-count')).toHaveText('1 шт.')

  await page.getByTestId('nav-catalog').click()
  await expect(page.getByTestId('cart-count')).toHaveText('1 шт.')

  await page.reload()
  await expect(page.getByTestId('cart-count')).toHaveText('1 шт.')
})

test('theme toggle switches the html data-theme attribute', async ({
  page,
}) => {
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')

  await page.getByTestId('theme-toggle').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')

  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
})

test('language toggle switches UI labels and persists', async ({ page }) => {
  await expect(page.getByTestId('nav-about')).toHaveText('О магазине')
  await expect(page.getByTestId('product-1')).toContainText('Рюкзак Fjallraven')

  await page.getByTestId('language-toggle').click()
  await expect(page.getByTestId('nav-about')).toHaveText('About')
  await expect(page.getByTestId('add-1')).toHaveText('Add to cart')
  await expect(page.getByTestId('product-1')).toContainText(
    'Fjallraven Backpack',
  )

  await page.reload()
  await expect(page.getByTestId('nav-about')).toHaveText('About')
})
