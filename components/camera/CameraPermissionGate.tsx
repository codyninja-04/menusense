'use client'

// Shown when the camera failed or permission was denied. Always offers the
// gallery-upload escape hatch so the product still works without camera access.
export function CameraPermissionGate({
  message,
  onRetry,
  onUpload
}: {
  message: string
  onRetry: () => void
  onUpload: () => void
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
      <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path
            d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"
            stroke="white"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M1 1l22 22" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
      <h2 className="text-[17px] font-semibold text-white">Camera unavailable</h2>
      <p className="mt-2 max-w-[260px] text-[14px] leading-relaxed text-white/70">{message}</p>

      <div className="mt-7 w-full max-w-[260px] space-y-3">
        <button
          type="button"
          onClick={onRetry}
          className="w-full rounded-xl bg-scan py-3 text-[15px] font-semibold text-white active:scale-[0.98]"
        >
          Try again
        </button>
        <button
          type="button"
          onClick={onUpload}
          className="w-full rounded-xl border border-white/25 py-3 text-[15px] font-semibold text-white active:scale-[0.98]"
        >
          Upload photo instead
        </button>
      </div>
    </div>
  )
}
