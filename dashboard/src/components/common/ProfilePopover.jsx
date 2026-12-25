import { useEffect, useId, useRef, useState } from "react";
import { LogOut } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { ROLE_LABEL } from "../../config/roles";
import Avatar from "../Avatar";

const DIVISION_LABEL = {
  dev: "Development Division",
  cp: "Competitive Programming Division",
  cb: "Capacity Building Division",
};

export default function ProfilePopover({ user }) {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelId = useId();
  const division = user.division
    ? DIVISION_LABEL[user.division] || user.division
    : "";

  const details = [
    { label: "Email", value: user.email },
    { label: "Username", value: user.username },
    { label: "Division", value: division },
    { label: "Account ID", value: user.id },
  ].filter((item) => item.value !== undefined && item.value !== null && item.value !== "");

  useEffect(() => {
    if (!open) return undefined;

    function closeOnOutsideClick(event) {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function handleLogout() {
    setOpen(false);
    logout();
  }

  return (
    <div
      className="profile-menu"
      ref={rootRef}
    >
      <button
        ref={triggerRef}
        type="button"
        className="profile-trigger"
        aria-label={`Open profile for ${user.name}`}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <Avatar name={user.name} size={38} />
        <span className="profile-trigger-copy">
          <b>{user.name}</b>
          <span>{ROLE_LABEL[user.role] || user.role}</span>
        </span>
      </button>

      {open && (
        <section
          className="profile-popover"
          id={panelId}
          role="region"
          aria-label="Profile information"
        >
          <div className="profile-popover-heading">
            <Avatar name={user.name} size={48} />
            <div className="profile-identity">
              <p className="profile-overline">Profile</p>
              <h2>{user.name}</h2>
              <p>{ROLE_LABEL[user.role] || user.role}</p>
            </div>
          </div>

          {details.length > 0 && (
            <dl className="profile-details">
              {details.map((detail) => (
                <div className="profile-detail" key={detail.label}>
                  <dt>{detail.label}</dt>
                  <dd>{detail.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <button
            type="button"
            className="profile-logout"
            onClick={handleLogout}
          >
            <LogOut size={17} strokeWidth={1.8} aria-hidden="true" />
            <span>Log out</span>
          </button>
        </section>
      )}
    </div>
  );
}
