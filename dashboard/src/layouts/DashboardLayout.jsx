import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import "./layout.css";

export default function DashboardLayout() {
  const [menuOpen, setMenuOpen] = useState(true);

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className={`dash ${menuOpen ? "sidebar-open" : "sidebar-closed"}`}>
      <Sidebar open={menuOpen} onClose={closeMenu} />

      <div className="dash-main">
        <Header onMenu={toggleMenu} />

        <main className="dash-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}