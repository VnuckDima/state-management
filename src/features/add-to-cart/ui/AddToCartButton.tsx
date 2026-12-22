import type { AddItemInput } from '@/entities/cart'
import { useCartStore } from '@/entities/cart'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui'
import { memo } from 'react'

interface AddToCartButtonProps {
  product: AddItemInput
}

function AddToCartButtonComponent({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem)
  const { t } = useI18n()

  return (
    <Button
      variant="primary"
      onClick={() => addItem(product)}
      data-testid={`add-${product.id}`}
    >
      {t('product.addToCart')}
    </Button>
  )
}

export const AddToCartButton = memo(AddToCartButtonComponent)
