import { useI18n } from '@/shared/i18n'
import type { Page } from '../model/types'
import { NavLink } from './NavLink'

interface NavProps {
  active: Page
  onNavigate: (page: Page) => void
}

export function Nav({ active, onNavigate }: NavProps) {
  const { t } = useI18n()

  return (
    <nav className="nav" aria-label={t('nav.aria')}>
      <NavLink
        label={t('nav.catalog')}
        page="catalog"
        active={active === 'catalog'}
        onNavigate={onNavigate}
        testId="nav-catalog"
      />
      <NavLink
        label={t('nav.about')}
        page="about"
        active={active === 'about'}
        onNavigate={onNavigate}
        testId="nav-about"
      />
    </nav>
  )
}
