import type { Page } from '../model/types'

interface NavLinkProps {
  label: string
  page: Page
  active: boolean
  onNavigate: (page: Page) => void
  testId: string
}

export function NavLink({
  label,
  page,
  active,
  onNavigate,
  testId,
}: NavLinkProps) {
  return (
    <button
      type="button"
      className={`nav__link ${active ? 'nav__link--active' : ''}`}
      onClick={() => onNavigate(page)}
      data-testid={testId}
    >
      {label}
    </button>
  )
}
