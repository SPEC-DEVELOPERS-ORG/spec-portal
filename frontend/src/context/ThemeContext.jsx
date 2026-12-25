import { useEffect, useState } from 'react'
import { ThemeContext } from './useTheme'

function readInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved) return saved !== 'light'
  } catch {
    // Ignore storage errors and fall back to system preference.
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(readInitialTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Ignore storage errors.
    }
  }, [dark])

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      {children}
    </ThemeContext.Provider>
  )
}
