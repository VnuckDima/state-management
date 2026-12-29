import type { ReactNode } from 'react'

interface IconButtonProps {
  label: string
  onClick: () => void
  children: ReactNode
  className: string
  testId?: string
}

export function IconButton({
  label,
  onClick,
  children,
  className,
  testId,
}: IconButtonProps) {
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={onClick}
      data-testid={testId}
    >
      {children}
    </button>
  )
}
