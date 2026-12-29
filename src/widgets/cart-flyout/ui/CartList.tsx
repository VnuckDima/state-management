import type { CartItem } from '@/entities/cart'
import { ClearCartButton } from '@/features/clear-cart'
import { useI18n } from '@/shared/i18n'
import { CartItemRow } from './CartItemRow'

interface CartListProps {
  items: CartItem[]
}

export function CartList({ items }: CartListProps) {
  const { t } = useI18n()

  if (items.length === 0) {
    return (
      <p className="cart-flyout__empty" data-testid="cart-empty">
        {t('cart.empty')}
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
