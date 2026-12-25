import { useTheme } from '../context/useTheme'

function SunIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></svg>
}

function MoonIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5"><path d="M20.4 15.4A8.5 8.5 0 0 1 8.6 3.6 8.5 8.5 0 1 0 20.4 15.4Z" /></svg>
}

export default function ThemeToggle({ className = 'fixed right-24 top-4 z-50' }) {
  const { dark, toggle } = useTheme()
  return <button type="button" onClick={toggle} aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-page text-spec shadow-sm transition hover:border-spec hover:bg-tint ${className}`}>
    {dark ? <MoonIcon /> : <SunIcon />}
  </button>
}
