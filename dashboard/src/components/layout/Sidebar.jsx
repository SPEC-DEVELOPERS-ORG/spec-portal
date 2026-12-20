import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { MENUS } from "../../config/menus";
import { ROLE_LABEL } from "../../config/roles";
import logo from "../../assets/spec-logo.png";

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const items = MENUS[user.role] || [];

  return (
    <>
      {open && <div className="sb-overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <img className="sb-logo" src={logo} alt="SPEC" />

        <nav className="sb-nav" aria-label="Main menu">
          {items.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={onClose} className={({ isActive }) => "sb-link" + (isActive ? " on" : "")}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sb-foot">
          <div className="sb-who">
            <b>{user.name}</b>
            <span>{ROLE_LABEL[user.role]}</span>
          </div>
          
        <button className="sb-link" onClick={logout}>Log out</button>
        </div>
      </aside>
    </>
  );
}
