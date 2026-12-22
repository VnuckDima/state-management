import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { useI18n } from '../model/i18n-context'
import { LocaleProvider } from './LocaleProvider'

function Consumer() {
  const { locale, toggleLocale, setLocale, t } = useI18n()
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span data-testid="label">{t('nav.catalog')}</span>
      <span data-testid="count">{t('cart.count', { count: 3 })}</span>
      <button type="button" onClick={toggleLocale}>
        toggle
      </button>
      <button type="button" onClick={() => setLocale('en')}>
        force-en
      </button>
    </div>
  )
}

describe('LocaleProvider', () => {
  it('throws when useI18n is used outside of the provider', () => {
    expect(() => render(<Consumer />)).toThrow(
      /useI18n must be used within a LocaleProvider/,
    )
  })

  it('translates strings for the active locale', () => {
    render(
      <LocaleProvider initialLocale="ru">
        <Consumer />
      </LocaleProvider>,
    )

    expect(screen.getByTestId('label')).toHaveTextContent('Каталог')
  })

  it('interpolates params into translated strings', () => {
    render(
      <LocaleProvider initialLocale="ru">
        <Consumer />
      </LocaleProvider>,
    )

    expect(screen.getByTestId('count')).toHaveTextContent('3 шт.')
  })

  it('toggles the locale and persists it to localStorage', async () => {
    const user = userEvent.setup()
    render(
      <LocaleProvider initialLocale="ru">
        <Consumer />
      </LocaleProvider>,
    )

    await user.click(screen.getByText('toggle'))

    expect(screen.getByTestId('locale')).toHaveTextContent('en')
    expect(screen.getByTestId('label')).toHaveTextContent('Catalog')
    expect(window.localStorage.getItem('mini-shop-locale')).toBe('en')
  })

  it('initialises from localStorage when no initialLocale is provided', () => {
    window.localStorage.setItem('mini-shop-locale', 'en')

    render(
      <LocaleProvider>
        <Consumer />
      </LocaleProvider>,
    )

    expect(screen.getByTestId('locale')).toHaveTextContent('en')
  })
})
