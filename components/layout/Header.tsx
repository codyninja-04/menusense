import Link from 'next/link'

export function Header({
  title,
  subtitle,
  action
}: {
  title: string
  subtitle?: string
  action?: React.ReactNode
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/90 px-5 py-4 backdrop-blur">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold leading-tight text-ink">{title}</h1>
          {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
    </header>
  )
}

export function BrandHeader() {
  return (
    <header className="flex items-center gap-2.5 px-5 py-4">
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-scan">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="white" strokeWidth="2.5" />
          <circle cx="12" cy="12" r="3.5" fill="white" />
        </svg>
      </span>
      <Link href="/scan" className="text-[17px] font-bold text-ink">
        MenuSense
      </Link>
    </header>
  )
}
