import { Price } from '@/shared/ui'
import type { ReactNode } from 'react'
import { memo } from 'react'
import type { LocalizedProduct } from '../model/types'

interface ProductCardProps {
  product: LocalizedProduct
  action?: ReactNode
}

function ProductCardComponent({ product, action }: ProductCardProps) {
  return (
    <article className="product-card" data-testid={`product-${product.id}`}>
      <div className="product-card__emoji" aria-hidden="true">
        {product.emoji}
      </div>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__desc">{product.description}</p>
      <div className="product-card__footer">
        <Price value={product.price} className="product-card__price" />
        {action}
      </div>
    </article>
  )
}

export const ProductCard = memo(ProductCardComponent)
