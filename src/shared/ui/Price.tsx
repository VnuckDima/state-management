import { formatPrice } from '@/shared/lib'

interface PriceProps {
  value: number
  className?: string
  testId?: string
}

export function Price({ value, className, testId }: PriceProps) {
  return (
    <span className={className} data-testid={testId}>
      {formatPrice(value)}
    </span>
  )
}
