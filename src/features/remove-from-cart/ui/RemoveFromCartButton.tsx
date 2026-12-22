import { useCartStore } from '@/entities/cart'
import { IconButton } from '@/shared/ui'

interface RemoveFromCartButtonProps {
  id: number
  title: string
}

export function RemoveFromCartButton({ id, title }: RemoveFromCartButtonProps) {
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <IconButton
      className="cart-item__remove"
      label={`Удалить ${title}`}
      onClick={() => removeItem(id)}
      testId={`remove-${id}`}
    >
      ✕
    </IconButton>
  )
}
