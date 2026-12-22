import type { AddItemInput } from '@/entities/cart'
import { useCartStore } from '@/entities/cart'
import { Button } from '@/shared/ui'
import { memo } from 'react'

interface AddToCartButtonProps {
  product: AddItemInput
}

function AddToCartButtonComponent({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem)

  return (
    <Button
      variant="primary"
      onClick={() => addItem(product)}
      data-testid={`add-${product.id}`}
    >
      В корзину
    </Button>
  )
}

export const AddToCartButton = memo(AddToCartButtonComponent)
