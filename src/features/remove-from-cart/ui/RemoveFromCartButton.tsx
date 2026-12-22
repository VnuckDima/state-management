import { useCartStore } from '@/entities/cart'
import { useI18n } from '@/shared/i18n'
import { IconButton } from '@/shared/ui'

interface RemoveFromCartButtonProps {
  id: number
  title: string
}

export function RemoveFromCartButton({ id, title }: RemoveFromCartButtonProps) {
  const removeItem = useCartStore((state) => state.removeItem)
  const { t } = useI18n()

  return (
    <IconButton
      className="cart-item__remove"
      label={t('cart.remove', { title })}
      onClick={() => removeItem(id)}
      testId={`remove-${id}`}
    >
      ✕
    </IconButton>
  )
}
