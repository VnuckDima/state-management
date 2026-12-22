import { useI18n } from '@/shared/i18n'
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
  const { t } = useI18n()

  return (
    <button
      type="button"
      className="cart-flyout__summary"
      onClick={onToggle}
      aria-expanded={expanded}
      data-testid="cart-flyout-toggle"
    >
      <span className="cart-flyout__label">{t('cart.title')}</span>
      <span data-testid="cart-count">{t('cart.count', { count })}</span>
      <Price value={total} testId="cart-total" />
    </button>
  )
}
