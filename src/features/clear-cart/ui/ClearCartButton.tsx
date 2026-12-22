import { useCartStore } from '@/entities/cart'
import { Button } from '@/shared/ui'

export function ClearCartButton() {
  const clear = useCartStore((state) => state.clear)

  return (
    <Button onClick={clear} data-testid="clear-cart">
      Очистить корзину
    </Button>
  )
}
