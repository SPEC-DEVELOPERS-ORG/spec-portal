import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { dark, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="fixed top-4 right-28 z-50 cursor-pointer rounded-full border  px-3.5 py-2 text-sm font-medium text-ink shadow transition"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}