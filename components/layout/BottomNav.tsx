'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Tab = {
  href: string
  label: string
  // match decides which tab is active for nested routes
  match: (path: string) => boolean
  icon: (active: boolean) => React.ReactNode
}

const TABS: Tab[] = [
  {
    href: '/scan',
    label: 'Scan',
    match: (p) => p.startsWith('/scan'),
    icon: (active) => <ScanIcon active={active} />
  },
  {
    href: '/log',
    label: 'Log',
    match: (p) => p === '/log',
    icon: (active) => <LogIcon active={active} />
  },
  {
    href: '/log/history',
    label: 'History',
    match: (p) => p.startsWith('/log/history'),
    icon: (active) => <HistoryIcon active={active} />
  },
  {
    href: '/settings',
    label: 'Settings',
    match: (p) => p.startsWith('/settings') || p.startsWith('/goals'),
    icon: (active) => <SettingsIcon active={active} />
  }
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="sticky bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur">
      <ul className="mx-auto flex max-w-app items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {TABS.map((tab) => {
          const active = tab.match(pathname)
          return (
            <li key={tab.href} className="flex-1">
              <Link
                href={tab.href}
                className="flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 text-[11px] font-medium"
                style={{ color: active ? '#16A34A' : '#6B7280' }}
              >
                {tab.icon(active)}
                <span>{tab.label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

const stroke = (active: boolean) => (active ? '#16A34A' : '#6B7280')

function ScanIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 8V5a2 2 0 012-2h3M21 8V5a2 2 0 00-2-2h-3M3 16v3a2 2 0 002 2h3M21 16v3a2 2 0 01-2 2h-3"
        stroke={stroke(active)}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3" stroke={stroke(active)} strokeWidth="2" />
    </svg>
  )
}

function LogIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M8 6h11M8 12h11M8 18h11"
        stroke={stroke(active)}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="4" cy="6" r="1.4" fill={stroke(active)} />
      <circle cx="4" cy="12" r="1.4" fill={stroke(active)} />
      <circle cx="4" cy="18" r="1.4" fill={stroke(active)} />
    </svg>
  )
}

function HistoryIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path d="M5 20V10M12 20V4M19 20v-7" stroke={stroke(active)} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SettingsIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="3" stroke={stroke(active)} strokeWidth="2" />
      <path
        d="M19.4 13a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-2.81 1.17V21a2 2 0 11-4 0v-.09A1.65 1.65 0 006 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.65 1.65 0 003.6 14a1.65 1.65 0 00-1.51-1H2a2 2 0 110-4h.09A1.65 1.65 0 003.6 8a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06A1.65 1.65 0 008 3.6a1.65 1.65 0 001-1.51V2a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06A1.65 1.65 0 0020.4 8c.06.14.09.28.09.42"
        stroke={stroke(active)}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
