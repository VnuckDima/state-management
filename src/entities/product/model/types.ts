import type { Locale } from '@/shared/i18n'

export interface ProductTranslation {
  title: string
  description: string
}

export interface Product {
  id: number
  price: number
  category: string
  emoji: string
  translations: Record<Locale, ProductTranslation>
}

export interface LocalizedProduct {
  id: number
  title: string
  description: string
  price: number
  category: string
  emoji: string
}
