import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { useTheme } from '../../context/useTheme'
import { getDivision } from '../../data/divisions'
import { demoNotifications } from '../../data/dashboardDemo'
import Logo from '../Logo'
import Avatar from '../ui/Avatar'
import {
  MenuIcon,
  BellIcon,
  UserIcon,
  SunIcon,
  MoonIcon,
  LogOutIcon,
} from '../ui/Icons'

export default function Topbar({ onToggleSidebar }) {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()

  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState(demoNotifications)

  const notifRef = useRef(null)
  const profileRef = useRef(null)

  const unreadCount = notifications.filter((n) => !n.read).length
  const division = getDivision(user?.division)

  useEffect(() => {
    const onPointerDown = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false)
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setNotifOpen(false)
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const handleLogout = () => {
    setProfileOpen(false)
    logout()
    navigate('/login')
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-page/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-page/85 lg:px-5">
      {/* Left: sidebar toggle + SPEC logo */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation sidebar"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink transition hover:bg-tint"
        >
          <MenuIcon className="h-5 w-5" />
        </button>

        <Link
          to="/dashboard"
          aria-label="Go to member dashboard"
          className="flex items-center gap-2 text-spec"
        >
          <Logo width={66} />
          <span className="hidden border-l border-line pl-2.5 text-xs font-semibold tracking-wider text-mute sm:inline">
            PORTAL
          </span>
        </Link>
      </div>

      {/* Right: notifications + avatar menu (intentionally no search bar in Version 1) */}
      <div className="flex items-center gap-2">
        {/* Notifications dropdown */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v)
              setProfileOpen(false)
            }}
            aria-label="Open notifications"
            aria-expanded={notifOpen}
            className="relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-ink transition hover:bg-tint"
          >
            <BellIcon className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-spec ring-2 ring-page" />
            )}
          </button>

          {notifOpen && (
            <div
              role="region"
              aria-label="Notifications"
              className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-page p-2 shadow-lg"
            >
              <div className="flex items-center justify-between px-3 py-2">
                <div>
                  <p className="text-sm font-semibold text-ink">Notifications</p>
                  
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="cursor-pointer text-xs font-medium text-spec hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="my-1 border-t border-line" />

              <ul className="max-h-72 space-y-1 overflow-y-auto">
                {notifications.map((item) => (
                  <li
                    key={item.id}
                    className={`rounded-xl px-3 py-2.5 text-sm ${
                      item.read ? 'opacity-75' : 'bg-tint'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-ink">{item.title}</p>
                      <span className="flex-none text-[11px] text-mute">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-mute">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Profile avatar dropdown */}
        <div ref={profileRef} className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v)
              setNotifOpen(false)
            }}
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            className="flex cursor-pointer items-center gap-2 rounded-full p-0.5 transition hover:bg-tint focus-visible:outline-2 focus-visible:outline-spec"
          >
            <Avatar name={user?.name} src={user?.avatarUrl} size="sm" />
          </button>

          {profileOpen && (
            <div
              role="menu"
              aria-label="Profile menu"
              className="absolute right-0 mt-2 w-64 rounded-2xl border border-line bg-page p-2 shadow-lg"
            >
              <div className="px-3 py-2.5">
                <p className="truncate text-sm font-semibold text-ink">
                  {user?.name || 'Member'}
                </p>
                <p className="mt-0.5 truncate text-xs text-mute">
                  {division ? `${division.name} Division` : 'SPEC Member'} ·{' '}
                  <span className="capitalize">{user?.role || 'student'}</span>
                </p>
              </div>

              <div className="my-1 border-t border-line" />

              <Link
                to="/profile"
                role="menuitem"
                onClick={() => setProfileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-ink transition hover:bg-tint"
              >
                <UserIcon className="h-4 w-4 text-mute" />
                <span>Profile</span>
              </Link>

              <button
                type="button"
                role="menuitem"
                onClick={toggle}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-ink transition hover:bg-tint"
              >
                <span className="flex items-center gap-2.5">
                  {dark ? (
                    <SunIcon className="h-4 w-4 text-mute" />
                  ) : (
                    <MoonIcon className="h-4 w-4 text-mute" />
                  )}
                  <span>{dark ? 'Light mode' : 'Dark mode'}</span>
                </span>
                <span className="rounded-full bg-tint px-2 py-0.5 text-[11px] font-medium text-mute">
                  {dark ? 'Dark' : 'Light'}
                </span>
              </button>

              <div className="my-1 border-t border-line" />

              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-red-500 transition hover:bg-tint"
              >
                <LogOutIcon className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
