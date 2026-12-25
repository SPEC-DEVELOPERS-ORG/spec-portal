import { useState } from 'react'
import { AuthContext } from './useAuth'

function readStoredUser() {
  try {
    const raw = localStorage.getItem('user')
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)

  const login = (userData) => {
    setUser(userData)
    try {
      localStorage.setItem('user', JSON.stringify(userData))
    } catch {
      // Ignore storage quota/availability errors in restricted environments.
    }
  }

  const updateUser = (partial) => {
    setUser((prev) => {
      if (!prev) return prev
      const next = { ...prev, ...partial }
      try {
        localStorage.setItem('user', JSON.stringify(next))
      } catch {
        // Ignore storage errors.
      }
      return next
    })
  }

  const logout = () => {
    setUser(null)
    try {
      localStorage.removeItem('user')
    } catch {
      // Ignore storage errors.
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
