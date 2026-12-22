import { useTheme } from '../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Переключить тему"
      aria-pressed={isDark}
      data-testid="theme-toggle"
    >
      <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span>
      <span data-testid="theme-label">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  )
}
