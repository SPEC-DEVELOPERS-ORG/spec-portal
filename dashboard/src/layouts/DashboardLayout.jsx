import { useEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import "./layout.css";

const MOBILE_QUERY = "(max-width: 800px)";

export default function DashboardLayout() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(MOBILE_QUERY).matches
  );
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const syncViewport = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) setMobileOpen(false);
    };

    media.addEventListener("change", syncViewport);
    return () => media.removeEventListener("change", syncViewport);
  }, []);

  useEffect(() => {
    if (!isMobile || !mobileOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMobile, mobileOpen]);

  const menuOpen = isMobile ? mobileOpen : !desktopCollapsed;
  const bodyClassName = [
    "dash-body",
    !isMobile && desktopCollapsed && "sidebar-collapsed",
    isMobile && mobileOpen && "drawer-open",
  ]
    .filter(Boolean)
    .join(" ");

  function toggleMenu() {
    if (isMobile) {
      setMobileOpen((prev) => !prev);
      return;
    }

    setDesktopCollapsed((prev) => !prev);
  }

  function closeMobileMenu() {
    setMobileOpen(false);
    menuButtonRef.current?.focus();
  }

  return (
    <div className="dashboard">
      <Header
        onMenu={toggleMenu}
        menuButtonRef={menuButtonRef}
        menuOpen={menuOpen}
        isMobile={isMobile}
      />

      <div className={bodyClassName}>
        <Sidebar
          open={isMobile && mobileOpen}
          collapsed={!isMobile && desktopCollapsed}
          mobile={isMobile}
          onClose={closeMobileMenu}
        />

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
