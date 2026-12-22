import type { CartItem } from '@/entities/cart'
import { useLocalizedProducts } from '@/entities/product'
import { QuantityStepper } from '@/features/change-cart-quantity'
import { RemoveFromCartButton } from '@/features/remove-from-cart'
import { Price } from '@/shared/ui'

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  const products = useLocalizedProducts()
  const localized = products.find((product) => product.id === item.id)
  const title = localized?.title ?? item.title

  return (
    <li className="cart-item" data-testid={`cart-item-${item.id}`}>
      <span className="cart-item__emoji" aria-hidden="true">
        {item.emoji}
      </span>
      <span className="cart-item__title">{title}</span>
      <QuantityStepper id={item.id} quantity={item.quantity} title={title} />
      <Price value={item.price * item.quantity} className="cart-item__price" />
      <RemoveFromCartButton id={item.id} title={title} />
    </li>
  )
}
