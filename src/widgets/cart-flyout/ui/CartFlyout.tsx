import {
  CartSummary,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  useCartStore,
} from '@/entities/cart'
import { useState } from 'react'
import { CartList } from './CartList'

export function CartFlyout() {
  const [open, setOpen] = useState(false)

  const items = useCartStore(selectCartItems)
  const count = useCartStore(selectCartCount)
  const total = useCartStore(selectCartTotal)

  return (
    <aside className="cart-flyout" data-testid="cart-flyout">
      <CartSummary
        count={count}
        total={total}
        expanded={open}
        onToggle={() => setOpen((value) => !value)}
      />
      {open && (
        <div className="cart-flyout__panel">
          <CartList items={items} />
        </div>
      )}
    </aside>
  )
}
