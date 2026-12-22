import { LanguageSwitcher } from '@/features/switch-language'
import { ThemeToggle } from '@/features/toggle-theme'

export function Header() {
  return (
    <header className="header">
      <h1 className="header__title">🛍️ Mini Shop</h1>
      <div className="header__controls">
        <LanguageSwitcher />
        <ThemeToggle />
      </div>
    </header>
  )
}
