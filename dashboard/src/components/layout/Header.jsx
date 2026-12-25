import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { MENUS } from "../../config/menus";
import ThemeToggle from "../ThemeToggle";
import ProfilePopover from "../common/ProfilePopover";
import logo from "../../assets/spec-logo.png";

export default function Header({ onMenu, menuButtonRef, menuOpen, isMobile }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const menuItems = (MENUS[user.role] ?? []).flatMap((entry) => entry.items ?? [entry]);
  const pageTitle = menuItems.find((entry) => entry.path === pathname)?.label;
  const menuLabel = isMobile
    ? menuOpen
      ? "Close navigation"
      : "Open navigation"
    : menuOpen
      ? "Collapse sidebar"
      : "Expand sidebar";

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-btn"
          onClick={onMenu}
          aria-label={menuLabel}
          aria-expanded={menuOpen}
          aria-controls="dashboard-sidebar"
        >
          <Menu size={21} strokeWidth={2} aria-hidden="true" />
        </button>

        <img className="header-logo" src={logo} alt="SPEC Logo" />
        {pageTitle && <span className="topbar-title">{pageTitle}</span>}
      </div>

      <div className="topbar-actions">
        <ProfilePopover user={user} />
        <ThemeToggle />
      </div>
    </header>
  );
}
