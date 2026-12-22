import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { useTheme } from '../model/theme-context'
import { ThemeProvider } from './ThemeProvider'

function Consumer() {
  const { theme, toggleTheme, setTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button type="button" onClick={toggleTheme}>
        toggle
      </button>
      <button type="button" onClick={() => setTheme('dark')}>
        force-dark
      </button>
    </div>
  )
}

describe('ThemeContext', () => {
  it('throws when useTheme is used outside of the provider', () => {
    expect(() => render(<Consumer />)).toThrow(
      /useTheme must be used within a ThemeProvider/,
    )
  })

  it('toggles theme and reflects it on the document element', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider initialTheme="light">
        <Consumer />
      </ThemeProvider>,
    )

    expect(screen.getByTestId('theme-value')).toHaveTextContent('light')

    await user.click(screen.getByText('toggle'))

    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('persists theme to localStorage and reads it back', async () => {
    const user = userEvent.setup()
    render(
      <ThemeProvider initialTheme="light">
        <Consumer />
      </ThemeProvider>,
    )

    await user.click(screen.getByText('force-dark'))

    expect(window.localStorage.getItem('mini-shop-theme')).toBe('dark')
  })

  it('initialises from localStorage when no initialTheme is provided', () => {
    window.localStorage.setItem('mini-shop-theme', 'dark')

    render(
      <ThemeProvider>
        <Consumer />
      </ThemeProvider>,
    )

    expect(screen.getByTestId('theme-value')).toHaveTextContent('dark')
  })
})
