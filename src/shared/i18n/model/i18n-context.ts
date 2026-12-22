import { createContext, useContext } from 'react'
import type { Locale, TranslationKey } from './dictionaries'

export type TranslationParams = Record<string, string | number>

export interface I18nContextValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  toggleLocale: () => void
  t: (key: TranslationKey, params?: TranslationParams) => string
}

export const I18nContext = createContext<I18nContextValue | undefined>(
  undefined,
)

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error('useI18n must be used within a LocaleProvider')
  }
  return context
}
