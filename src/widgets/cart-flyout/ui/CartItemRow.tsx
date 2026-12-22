import type { CartItem } from '@/entities/cart'
import { QuantityStepper } from '@/features/change-cart-quantity'
import { RemoveFromCartButton } from '@/features/remove-from-cart'
import { Price } from '@/shared/ui'

interface CartItemRowProps {
  item: CartItem
}

export function CartItemRow({ item }: CartItemRowProps) {
  return (
    <li className="cart-item" data-testid={`cart-item-${item.id}`}>
      <span className="cart-item__emoji" aria-hidden="true">
        {item.emoji}
      </span>
      <span className="cart-item__title">{item.title}</span>
      <QuantityStepper
        id={item.id}
        quantity={item.quantity}
        title={item.title}
      />
      <Price value={item.price * item.quantity} className="cart-item__price" />
      <RemoveFromCartButton id={item.id} title={item.title} />
    </li>
  )
}
