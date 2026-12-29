import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'default' | 'primary'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

export function Button({
  variant = 'default',
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = ['btn']
  if (variant === 'primary') {
    classes.push('btn--primary')
  }
  if (className) {
    classes.push(className)
  }

  return (
    <button type="button" className={classes.join(' ')} {...rest}>
      {children}
    </button>
  )
}
