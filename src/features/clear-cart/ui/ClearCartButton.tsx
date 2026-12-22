import { useCartStore } from '@/entities/cart'
import { useI18n } from '@/shared/i18n'
import { Button } from '@/shared/ui'

export function ClearCartButton() {
  const clear = useCartStore((state) => state.clear)
  const { t } = useI18n()

  return (
    <Button onClick={clear} data-testid="clear-cart">
      {t('cart.clear')}
    </Button>
  )
}
