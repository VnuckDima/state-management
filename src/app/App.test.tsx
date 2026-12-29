import { useCartStore } from '@/entities/cart'
import { ThemeProvider } from '@/features/toggle-theme'
import { LocaleProvider } from '@/shared/i18n'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './routes'

function renderApp() {
  return render(
    <LocaleProvider initialLocale="ru">
      <ThemeProvider initialTheme="light">
        <MemoryRouter initialEntries={['/']}>
          <AppRoutes />
        </MemoryRouter>
      </ThemeProvider>
    </LocaleProvider>,
  )
}

describe('App (integration)', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders the product catalog on the default page', () => {
    renderApp()

    expect(screen.getByText('Рюкзак Fjallraven')).toBeInTheDocument()
  })

  it('adds a product to the cart and updates the summary', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByTestId('add-1'))

    expect(screen.getByTestId('cart-count')).toHaveTextContent('1 шт.')
    expect(screen.getByTestId('cart-total')).toHaveTextContent('$109.95')
  })

  it('changes quantity and removes items from the flyout', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByTestId('add-1'))
    await user.click(screen.getByTestId('cart-flyout-toggle'))

    await user.click(screen.getByTestId('increment-1'))
    expect(screen.getByTestId('qty-1')).toHaveTextContent('2')

    await user.click(screen.getByTestId('decrement-1'))
    expect(screen.getByTestId('qty-1')).toHaveTextContent('1')

    await user.click(screen.getByTestId('remove-1'))
    expect(screen.getByTestId('cart-empty')).toBeInTheDocument()
  })

  it('keeps the cart across navigation between pages', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByTestId('add-1'))
    await user.click(screen.getByTestId('nav-about'))

    expect(
      screen.getByRole('heading', { name: 'О магазине' }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1 шт.')

    await user.click(screen.getByTestId('nav-catalog'))
    expect(screen.getByTestId('cart-count')).toHaveTextContent('1 шт.')
  })

  it('toggles the theme from the header', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(screen.getByTestId('theme-toggle'))

    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(screen.getByTestId('theme-label')).toHaveTextContent('Dark')
  })

  it('switches the language from the header', async () => {
    const user = userEvent.setup()
    renderApp()

    expect(screen.getByTestId('nav-about')).toHaveTextContent('О магазине')
    expect(screen.getByText('Рюкзак Fjallraven')).toBeInTheDocument()

    await user.click(screen.getByTestId('language-toggle'))

    expect(screen.getByTestId('language-label')).toHaveTextContent('EN')
    expect(screen.getByTestId('nav-about')).toHaveTextContent('About')
    expect(screen.getByTestId('add-1')).toHaveTextContent('Add to cart')
    expect(screen.getByText('Fjallraven Backpack')).toBeInTheDocument()
    expect(
      screen.getByText('Your perfect companion for everyday adventures.'),
    ).toBeInTheDocument()
  })

  it('clears the cart', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByTestId('add-1'))
    await user.click(screen.getByTestId('cart-flyout-toggle'))
    await user.click(screen.getByTestId('clear-cart'))

    expect(screen.getByTestId('cart-count')).toHaveTextContent('0 шт.')
  })
})
