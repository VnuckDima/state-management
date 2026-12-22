import { useI18n } from '@/shared/i18n'

export function LanguageSwitcher() {
  const { locale, toggleLocale, t } = useI18n()

  return (
    <button
      type="button"
      className="language-toggle"
      onClick={toggleLocale}
      aria-label={t('language.toggle')}
      data-testid="language-toggle"
    >
      <span aria-hidden="true">🌐</span>
      <span data-testid="language-label">{locale.toUpperCase()}</span>
    </button>
  )
}
