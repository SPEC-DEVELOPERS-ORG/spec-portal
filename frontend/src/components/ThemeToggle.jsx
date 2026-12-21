import { useTheme } from '../context/useTheme'

export default function ThemeToggle() {
  const { dark, toggle } = useTheme()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="fixed right-24 top-4 z-50 cursor-pointer rounded-full border border-line bg-page/90 px-3.5 py-2 text-sm font-medium text-ink shadow-sm backdrop-blur transition hover:border-spec"
    >
      {dark ? '☀️' : '🌙'}
    </button>
  )
}