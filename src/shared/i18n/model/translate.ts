import type { Locale, TranslationKey } from './dictionaries'
import { dictionaries } from './dictionaries'
import type { TranslationParams } from './i18n-context'

export function translate(
  locale: Locale,
  key: TranslationKey,
  params?: TranslationParams,
): string {
  let value: string = dictionaries[locale][key]
  if (params) {
    for (const [name, replacement] of Object.entries(params)) {
      value = value.replaceAll(`{${name}}`, String(replacement))
    }
  }
  return value
}
