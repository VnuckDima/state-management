import { useI18n } from '@/shared/i18n'
import { useTheme } from '../model/theme-context'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useI18n()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={t('theme.toggle')}
      aria-pressed={isDark}
      data-testid="theme-toggle"
    >
      <span aria-hidden="true">{isDark ? '🌙' : '☀️'}</span>
      <span data-testid="theme-label">{isDark ? 'Dark' : 'Light'}</span>
    </button>
  )
}
