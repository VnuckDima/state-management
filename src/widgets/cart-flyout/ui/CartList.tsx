import type { CartItem } from '@/entities/cart'
import { ClearCartButton } from '@/features/clear-cart'
import { CartItemRow } from './CartItemRow'

interface CartListProps {
  items: CartItem[]
}

export function CartList({ items }: CartListProps) {
  if (items.length === 0) {
    return (
      <p className="cart-flyout__empty" data-testid="cart-empty">
        Корзина пуста
      </p>
    )
  }

  return (
    <>
      <ul className="cart-list">
        {items.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </ul>
      <ClearCartButton />
    </>
  )
}
