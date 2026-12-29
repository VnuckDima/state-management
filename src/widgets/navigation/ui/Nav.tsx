import { useI18n } from "@/shared/i18n";
import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }: { isActive: boolean }): string =>
  `nav__link${isActive ? " nav__link--active" : ""}`;

export function Nav() {
  const { t } = useI18n();

  return (
    <nav className="nav" aria-label={t("nav.aria")}>
      <NavLink to="/" end className={linkClass} data-testid="nav-catalog">
        {t("nav.catalog")}
      </NavLink>
      <NavLink to="/about" className={linkClass} data-testid="nav-about">
        {t("nav.about")}
      </NavLink>
    </nav>
  );
}
