import { memo } from 'react'
import { useCartStore } from '../store/cartStore'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
}

function ProductCardComponent({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <article className="product-card" data-testid={`product-${product.id}`}>
      <div className="product-card__emoji" aria-hidden="true">
        {product.emoji}
      </div>
      <h3 className="product-card__title">{product.title}</h3>
      <p className="product-card__desc">{product.description}</p>
      <div className="product-card__footer">
        <span className="product-card__price">${product.price.toFixed(2)}</span>
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => addItem(product)}
          data-testid={`add-${product.id}`}
        >
          В корзину
        </button>
      </div>
    </article>
  )
}

export const ProductCard = memo(ProductCardComponent)
