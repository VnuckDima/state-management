import { useCartStore } from '@/entities/cart'
import { IconButton } from '@/shared/ui'

interface QuantityStepperProps {
  id: number
  quantity: number
  title: string
}

export function QuantityStepper({ id, quantity, title }: QuantityStepperProps) {
  const increment = useCartStore((state) => state.increment)
  const decrement = useCartStore((state) => state.decrement)

  return (
    <div className="cart-item__qty">
      <IconButton
        className="qty-btn"
        label={`Уменьшить ${title}`}
        onClick={() => decrement(id)}
        testId={`decrement-${id}`}
      >
        −
      </IconButton>
      <span data-testid={`qty-${id}`}>{quantity}</span>
      <IconButton
        className="qty-btn"
        label={`Увеличить ${title}`}
        onClick={() => increment(id)}
        testId={`increment-${id}`}
      >
        +
      </IconButton>
    </div>
  )
}
