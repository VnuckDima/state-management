import type { Page } from '../model/types'
import { NavLink } from './NavLink'

interface NavProps {
  active: Page
  onNavigate: (page: Page) => void
}

export function Nav({ active, onNavigate }: NavProps) {
  return (
    <nav className="nav" aria-label="Основная навигация">
      <NavLink
        label="Каталог"
        page="catalog"
        active={active === 'catalog'}
        onNavigate={onNavigate}
        testId="nav-catalog"
      />
      <NavLink
        label="О магазине"
        page="about"
        active={active === 'about'}
        onNavigate={onNavigate}
        testId="nav-about"
      />
    </nav>
  )
}
