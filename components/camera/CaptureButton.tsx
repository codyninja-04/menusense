'use client'

export function CaptureButton({
  onCapture,
  disabled
}: {
  onCapture: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onCapture}
      disabled={disabled}
      aria-label="Capture menu"
      className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-4 border-white/80 transition-transform active:scale-95 disabled:opacity-50"
    >
      <span className="h-[56px] w-[56px] rounded-full bg-white shadow-[0_0_0_2px_rgba(0,0,0,0.05)]" />
    </button>
  )
}
