import { useI18n } from '@/shared/i18n'
import { useMemo } from 'react'
import {
  selectPage,
  selectPageSize,
  selectProducts,
  useProductStore,
} from './productStore'
import type { LocalizedProduct } from './types'

export function usePaginatedProducts(): LocalizedProduct[] {
  const products = useProductStore(selectProducts)
  const page = useProductStore(selectPage)
  const pageSize = useProductStore(selectPageSize)
  const { locale } = useI18n()

  return useMemo(() => {
    const start = (page - 1) * pageSize
    return products.slice(start, start + pageSize).map((product) => ({
      id: product.id,
      price: product.price,
      category: product.category,
      emoji: product.emoji,
      title: product.translations[locale].title,
      description: product.translations[locale].description,
    }))
  }, [products, page, pageSize, locale])
}
