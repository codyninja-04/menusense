'use client'

import { RefObject } from 'react'
import { CaptureButton } from './CaptureButton'
import { CameraPermissionGate } from './CameraPermissionGate'

type CameraState = 'idle' | 'requesting' | 'active' | 'captured' | 'error'

export function CameraView({
  videoRef,
  state,
  error,
  onStart,
  onCapture,
  onUpload,
  scansLeft
}: {
  videoRef: RefObject<HTMLVideoElement>
  state: CameraState
  error: string | null
  onStart: () => void
  onCapture: () => void
  onUpload: () => void
  scansLeft: number | null
}) {
  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-black">
      {/* Live video sits underneath the overlay. Only visible once active. */}
      <video
        ref={videoRef}
        playsInline
        muted
        className={`absolute inset-0 h-full w-full object-cover ${
          state === 'active' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {state === 'error' ? (
        <CameraPermissionGate
          message={error ?? 'Something went wrong with the camera.'}
          onRetry={onStart}
          onUpload={onUpload}
        />
      ) : (
        <>
          {/* Top gradient + helper text */}
          <div className="pointer-events-none relative z-10 bg-gradient-to-b from-black/60 to-transparent px-5 pb-10 pt-5">
            <p className="text-center text-[14px] font-medium text-white">
              Point at the menu
            </p>
            {scansLeft !== null && (
              <p className="mt-1 text-center text-[12px] text-white/70">
                {scansLeft} {scansLeft === 1 ? 'scan' : 'scans'} left this month
              </p>
            )}
          </div>

          {/* Center framing guide */}
          <div className="pointer-events-none relative z-10 flex flex-1 items-center justify-center px-8">
            <div className="aspect-[3/4] w-full max-w-[260px] rounded-2xl border-2 border-white/40" />
          </div>

          {/* Bottom controls */}
          <div className="relative z-10 flex flex-col items-center gap-4 bg-gradient-to-t from-black/70 to-transparent px-5 pb-[calc(env(safe-area-inset-bottom)+24px)] pt-10">
            {state === 'idle' && (
              <button
                type="button"
                onClick={onStart}
                className="w-full max-w-[260px] rounded-xl bg-scan py-3.5 text-[15px] font-semibold text-white active:scale-[0.98]"
              >
                Start scanning
              </button>
            )}

            {state === 'requesting' && (
              <div className="flex flex-col items-center gap-3 py-2 text-white/80">
                <Spinner />
                <p className="text-[13px]">Allowing camera access…</p>
              </div>
            )}

            {state === 'active' && (
              <>
                <CaptureButton onCapture={onCapture} />
                <button
                  type="button"
                  onClick={onUpload}
                  className="text-[13px] font-medium text-white/80 underline-offset-2 active:underline"
                >
                  Upload from gallery
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function Spinner() {
  return (
    <svg className="h-6 w-6 animate-spin text-white" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M22 12a10 10 0 00-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
