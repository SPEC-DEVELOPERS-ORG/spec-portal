import { useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { MENUS } from "../../config/menus";
import ThemeToggle from "../ThemeToggle";
import { ROLE_LABEL } from "../../config/roles";
import Avatar from "../Avatar";

export default function Header({ onMenu }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const current = (MENUS[user.role] || []).find((i) => i.path === pathname);

  return (
  <header className="topbar">
  <button
  className="menu-btn"
  onClick={onMenu}
  aria-label="Toggle sidebar"
>
  ☰
</button>

  <span className="topbar-title">{current?.label}</span>

  <div className="topbar-actions">

  <div className="topbar-user">
  <Avatar name={user.name} size={44} />

  <div className="user-info">
    <b>{user.name}</b>
    <span>{ROLE_LABEL[user.role]}</span>
  </div>
</div>
    <ThemeToggle />
  </div>
</header>
  );
}
