import { ThemeToggle } from '@/features/toggle-theme'

export function Header() {
  return (
    <header className="header">
      <h1 className="header__title">🛍️ Mini Shop</h1>
      <ThemeToggle />
    </header>
  )
}
