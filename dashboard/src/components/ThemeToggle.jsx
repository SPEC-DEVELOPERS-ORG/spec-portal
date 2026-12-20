import { Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import "../styles/ThemeToggle.css";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  const dark = theme === "dark";

  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
    >
      <span className="theme-icon">
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </span>

      <span className="theme-label">
        {dark ? "Light Mode" : "Dark Mode"}
      </span>
    </button>
  );
}