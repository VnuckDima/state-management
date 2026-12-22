import { Price } from '@/shared/ui'

interface CartSummaryProps {
  count: number
  total: number
  expanded: boolean
  onToggle: () => void
}

export function CartSummary({
  count,
  total,
  expanded,
  onToggle,
}: CartSummaryProps) {
  return (
    <button
      type="button"
      className="cart-flyout__summary"
      onClick={onToggle}
      aria-expanded={expanded}
      data-testid="cart-flyout-toggle"
    >
      <span className="cart-flyout__label">🛒 Корзина</span>
      <span data-testid="cart-count">{count} шт.</span>
      <Price value={total} testId="cart-total" />
    </button>
  )
}
