import { useI18n } from '@/shared/i18n'
import { useMemo } from 'react'
import { selectProducts, useProductStore } from './productStore'
import type { LocalizedProduct } from './types'

export function useLocalizedProducts(): LocalizedProduct[] {
  const products = useProductStore(selectProducts)
  const { locale } = useI18n()

  return useMemo(
    () =>
      products.map((product) => ({
        id: product.id,
        price: product.price,
        category: product.category,
        emoji: product.emoji,
        title: product.translations[locale].title,
        description: product.translations[locale].description,
      })),
    [products, locale],
  )
}
