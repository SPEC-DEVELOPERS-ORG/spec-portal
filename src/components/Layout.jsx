import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

const links = [
  ['/home', 'Home'],
  ['/divisions', 'Divisions'],
  ['/team-matcher', 'Team matcher'],
  ['/projects', 'Projects'],
  ['/showcase', 'Showcase'],
]

export default function Layout() {
  const { dark, toggle } = useTheme()
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-navy dark:text-white">
      <nav className="flex items-center gap-2 border-b border-gray-200 dark:border-white/10 px-6 py-3">
        <Logo className="text-xl text-spec mr-4" />

        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg transition ${
                isActive ? 'bg-spec/20 text-spec' : 'hover:bg-black/5 dark:hover:bg-white/10'
              }`
            }
          >
            {label}
          </NavLink>
        ))}

        <div className="ml-auto flex items-center gap-4">
          <button onClick={toggle} className="text-lg" title="Toggle theme">
            {dark ? '☀️' : '🌙'}
          </button>
          <button onClick={handleLogout} className="hover:text-spec">Sign out</button>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}