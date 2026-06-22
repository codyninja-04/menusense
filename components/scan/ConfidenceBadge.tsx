const STYLES: Record<'high' | 'medium' | 'low', { bg: string; text: string; label: string }> = {
  high: { bg: 'bg-scan/10', text: 'text-scan', label: 'High confidence' },
  medium: { bg: 'bg-warning/10', text: 'text-warning', label: 'Medium confidence' },
  low: { bg: 'bg-danger/10', text: 'text-danger', label: 'Low confidence' }
}

export function ConfidenceBadge({ level }: { level: 'high' | 'medium' | 'low' }) {
  const s = STYLES[level]
  return (
    <span
      className={`inline-flex flex-none items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${s.bg} ${s.text}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {s.label}
    </span>
  )
}
