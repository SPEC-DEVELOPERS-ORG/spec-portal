import { useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { getDivision } from '../../data/divisions'
import {
  HomeIcon,
  LayersIcon,
  CalendarIcon,
  ShowcaseIcon,
  SendIcon,
  UserIcon,
  CloseIcon,
} from '../ui/Icons'

export default function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
}) {
  const { user } = useAuth()
  const { pathname } = useLocation()

  const division = getDivision(user?.division)

  const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: HomeIcon, end: true },
    {
      to: '/divisions',
      label: 'My Division',
      icon: LayersIcon,
      matchPrefix: '/divisions/',
    },
    { to: '/events', label: 'Events', icon: CalendarIcon },
    { to: '/showcase', label: 'Showcase', icon: ShowcaseIcon },
    { type: 'separator', key: 'showcase-divider' },
    { to: '/telegram', label: 'Telegram', icon: SendIcon, end: true },
    { to: '/profile', label: 'Profile', icon: UserIcon, end: true },
  ]

  // Close mobile drawer when Escape is pressed
  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCloseMobile()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onCloseMobile])

  const renderLink = (item) => {
    if (item.type === 'separator') {
      return (
        <div
          key={item.key}
          role="separator"
          aria-orientation="horizontal"
          className="my-2 h-px w-full bg-line"
        />
      )
    }

    const { to, label, icon: Icon, end, matchPrefix } = item
    const isPrefixMatch = matchPrefix ? pathname.startsWith(matchPrefix) : false
    return (
      <NavLink
        key={label}
        to={to}
        end={end}
        onClick={onCloseMobile}
        title={collapsed ? label : undefined}
        className={({ isActive }) => {
          const active = isActive || isPrefixMatch
          return `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
            active
              ? 'bg-spec/12 text-spec'
              : 'text-mute hover:bg-tint hover:text-ink'
          } ${collapsed ? 'lg:justify-center lg:px-0' : ''}`
        }}
      >
        <Icon className="h-5 w-5 flex-none" />
        <span className={`truncate ${collapsed ? 'lg:hidden' : ''}`}>{label}</span>
      </NavLink>
    )
  }

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Desktop persistent collapsible rail */}
      <aside
        aria-label="Primary navigation"
        className={`fixed bottom-0 left-0 top-16 z-30 hidden border-r border-line bg-page transition-[width] duration-200 ease-out lg:flex lg:flex-col ${
          collapsed ? 'w-[72px]' : 'w-60'
        }`}
      >
        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map(renderLink)}
        </nav>

        {!collapsed && division && (
          <div className="m-3 rounded-xl border border-line bg-tint p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-mute">
              Assigned division
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
              <span aria-hidden="true">{division.icon}</span>
              <span className="truncate">{division.name}</span>
            </p>
          </div>
        )}
      </aside>

      {/* Mobile slide-out drawer */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-page shadow-xl transition-transform duration-200 ease-out lg:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <span className="text-sm font-semibold tracking-wide text-ink">
            Navigation
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-mute transition hover:bg-tint hover:text-ink"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          {navItems.map(renderLink)}
        </nav>

        {division && (
          <div className="m-3 rounded-xl border border-line bg-tint p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-mute">
              Assigned division
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-ink">
              <span aria-hidden="true">{division.icon}</span>
              <span className="truncate">{division.name}</span>
            </p>
          </div>
        )}
      </aside>
    </>
  )
}
