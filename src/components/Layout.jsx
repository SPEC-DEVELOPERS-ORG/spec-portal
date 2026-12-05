import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import Logo from './Logo'

const links = [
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
    <div className="min-h-screen bg-page text-ink">
      <nav className="flex items-center gap-2 overflow-x-auto border-b border-line px-6 py-3">
        <Logo width={58} className="mr-4 flex-none text-spec" />

        {links.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-lg px-4 py-2 transition ${
                isActive ? 'bg-tint font-semibold text-spec' : 'text-mute hover:bg-tint'
              }`
            }
          >
            {label}
          </NavLink>
        ))}

        <div className="ml-auto flex items-center gap-4">
         
          <button onClick={handleLogout} className="whitespace-nowrap text-mute hover:text-spec">Sign out</button>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl p-6">
        <Outlet />
      </main>
    </div>
  )
}
