'use client'

// Confirmation step after capture: "Does this look good?" before we spend a scan.
export function ImagePreview({
  dataUrl,
  onConfirm,
  onRetake,
  isScanning
}: {
  dataUrl: string
  onConfirm: () => void
  onRetake: () => void
  isScanning: boolean
}) {
  return (
    <div className="flex flex-1 flex-col bg-black">
      <div className="flex flex-1 items-center justify-center overflow-hidden p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dataUrl}
          alt="Captured menu"
          className="max-h-full max-w-full rounded-2xl object-contain"
        />
      </div>

      <div className="space-y-3 px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-4">
        <p className="text-center text-[14px] text-white/80">
          Does this look clear enough to read?
        </p>
        <button
          type="button"
          onClick={onConfirm}
          disabled={isScanning}
          className="w-full rounded-xl bg-scan py-3.5 text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-60"
        >
          {isScanning ? 'Scanning…' : 'Scan this menu'}
        </button>
        <button
          type="button"
          onClick={onRetake}
          disabled={isScanning}
          className="w-full rounded-xl border border-white/25 py-3 text-[15px] font-semibold text-white active:scale-[0.98] disabled:opacity-50"
        >
          Retake
        </button>
      </div>
    </div>
  )
}
