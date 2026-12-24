import { useEffect } from 'react'
import { NavLink, useLocation, useParams } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import { getDivision } from '../../data/divisions'
import {
  LayersIcon,
  ClockIcon,
  BookOpenIcon,
  UsersIcon,
  CalendarIcon,
  ShowcaseIcon,
  ActivityIcon,
  SendIcon,
  UserIcon,
  CloseIcon,
} from '../ui/Icons'

const sectionLinks = [
  { tab: 'roadmap', label: 'Roadmap', icon: ClockIcon },
  { tab: 'resources', label: 'Resources', icon: BookOpenIcon },
  { tab: 'teammates', label: 'Teammates', icon: UsersIcon },
]

const mainLinks = [
  { to: '/events', label: 'Events', icon: CalendarIcon },
  { to: '/showcase', label: 'Showcase', icon: ShowcaseIcon },
  { to: '/activity', label: 'Activity', icon: ActivityIcon },
]

const lowerLinks = [
  { to: '/telegram', label: 'Telegram', icon: SendIcon },
  { to: '/profile', label: 'Profile', icon: UserIcon },
]

export default function Sidebar({ collapsed, mobileOpen, onCloseMobile }) {
  const { user } = useAuth()
  const { pathname, search } = useLocation()
  const { slug: routeSlug } = useParams()
  const division = getDivision(user?.division || routeSlug)
  const requestedTab = new URLSearchParams(search).get('tab') || 'overview'
  const divisionPageActive = pathname === '/my-division' || pathname.startsWith('/divisions/')
  const myDivisionActive = pathname === '/my-division' || (pathname.startsWith('/divisions/') && requestedTab === 'overview')

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onCloseMobile()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen, onCloseMobile])

  const linkClass = (active, iconOnly = false) =>
    `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
      active ? 'bg-spec/12 text-spec' : 'text-mute hover:bg-tint hover:text-ink'
    } ${iconOnly ? 'lg:justify-center lg:px-0' : ''}`

  const renderDivisionLinks = (mobile = false) => sectionLinks.map(({ tab, label, icon: Icon }) => {
    const target = division || routeSlug
      ? `/divisions/${division?.slug || routeSlug}?tab=${tab}`
      : `/my-division?tab=${tab}`
    const active = divisionPageActive && requestedTab === tab && tab !== 'overview'
    return (
      <NavLink
        key={tab}
        to={target}
        onClick={mobile ? onCloseMobile : undefined}
        title={collapsed && !mobile ? label : undefined}
        className={linkClass(active, collapsed && !mobile)}
      >
        <Icon className="h-5 w-5 flex-none" />
        <span className={collapsed && !mobile ? 'lg:hidden' : ''}>{label}</span>
      </NavLink>
    )
  })

  const renderLinks = (items, mobile = false) => items.map(({ to, label, icon: Icon }) => (
    <NavLink
      key={to}
      to={to}
      onClick={mobile ? onCloseMobile : undefined}
      title={collapsed && !mobile ? label : undefined}
      className={({ isActive }) => linkClass(isActive, collapsed && !mobile)}
    >
      <Icon className="h-5 w-5 flex-none" />
      <span className={collapsed && !mobile ? 'lg:hidden' : ''}>{label}</span>
    </NavLink>
  ))

  const renderNavigation = (mobile = false) => (
    <nav className="flex flex-1 flex-col gap-1 p-3">
      <NavLink
        to={division ? `/divisions/${division.slug}?tab=overview` : '/my-division'}
        end
        onClick={mobile ? onCloseMobile : undefined}
        title={collapsed && !mobile ? 'My Division' : undefined}
        className={linkClass(myDivisionActive, collapsed && !mobile)}
      >
        <LayersIcon className="h-5 w-5 flex-none" />
        <span className={collapsed && !mobile ? 'lg:hidden' : ''}>My Division</span>
      </NavLink>
      <div className="ml-3 space-y-1 border-l border-line pl-2">
        {renderDivisionLinks(mobile)}
      </div>
      <div role="separator" aria-orientation="horizontal" className="my-2 h-px w-full bg-line" />
      {renderLinks(mainLinks, mobile)}
      <div role="separator" aria-orientation="horizontal" className="my-2 h-px w-full bg-line" />
      {renderLinks(lowerLinks, mobile)}
    </nav>
  )

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[1px] lg:hidden" onClick={onCloseMobile} aria-hidden="true" />}

      <aside
        aria-label="Primary navigation"
        className={`fixed bottom-0 left-0 top-16 z-30 hidden border-r border-line bg-page transition-[width] duration-200 ease-out lg:flex lg:flex-col ${collapsed ? 'w-[72px]' : 'w-60'}`}
      >
        {renderNavigation()}
      </aside>

      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-page shadow-xl transition-transform duration-200 ease-out lg:hidden ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <span className="text-sm font-semibold tracking-wide text-ink">Navigation</span>
          <button type="button" onClick={onCloseMobile} aria-label="Close navigation menu" className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-mute transition hover:bg-tint hover:text-ink">
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        {renderNavigation(true)}
      </aside>
    </>
  )
}
