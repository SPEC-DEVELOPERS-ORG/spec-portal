// Lightweight inline SVG icon primitives so we stay dependency-free.
function IconBase({ children, className = 'h-5 w-5', strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export function MenuIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </IconBase>
  )
}

export function CloseIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </IconBase>
  )
}

export function HomeIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
      <path d="M9.5 21v-6h5v6" />
    </IconBase>
  )
}

export function LayersIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
      <path d="M3 17.5l9 5 9-5" />
    </IconBase>
  )
}

export function CalendarIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </IconBase>
  )
}

export function ShowcaseIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3" />
      <path d="M9 11l2 2 4-4" />
    </IconBase>
  )
}

export function BellIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </IconBase>
  )
}

export function UserIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20a8 8 0 0 1 16 0" />
    </IconBase>
  )
}

export function SendIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M22 2L11 13" />
      <path d="M22 2l-7 20-4-9-9-4 20-7z" />
    </IconBase>
  )
}

export function SunIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </IconBase>
  )
}

export function MoonIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
    </IconBase>
  )
}

export function LogOutIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </IconBase>
  )
}

export function ArrowRightIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </IconBase>
  )
}

export function CheckCircleIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 12l2 2 4-4" />
    </IconBase>
  )
}

export function ClockIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  )
}

export function ActivityIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M3 12h4l2.5-7 5 14 2.5-7H21" />
    </IconBase>
  )
}

export function CircleIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="12" r="8" />
    </IconBase>
  )
}

export function BookOpenIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M2 5a2 2 0 0 1 2-2h6a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4a2 2 0 0 1-2-2V5z" />
      <path d="M22 5a2 2 0 0 0-2-2h-6a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V5z" />
    </IconBase>
  )
}

export function MapPinIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M20 10c0 5-8 11-8 11s-8-6-8-11a8 8 0 1 1 16 0z" />
      <circle cx="12" cy="10" r="3" />
    </IconBase>
  )
}

export function ShieldIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
    </IconBase>
  )
}

export function AwardIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 12 7 21l5-2.5 5 2.5-1.5-9" />
      <path d="m10 8 1.3 1.3L14.5 6" />
    </IconBase>
  )
}

export function ArrowLeftIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M19 12H5" />
      <path d="M11 18l-6-6 6-6" />
    </IconBase>
  )
}

export function ExternalLinkIcon({ className }) {
  return (
    <IconBase className={className}>
      <path d="M14 4h6v6" />
      <path d="M10 14L20 4" />
      <path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </IconBase>
  )
}

export function UsersIcon({ className }) {
  return (
    <IconBase className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M17 14a4.5 4.5 0 0 1 4.5 4.5" />
    </IconBase>
  )
}

export function LockIcon({ className }) {
  return (
    <IconBase className={className}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </IconBase>
  )
}
