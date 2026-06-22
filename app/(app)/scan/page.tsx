'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCamera } from '@/hooks/useCamera'
import { CameraView } from '@/components/camera/CameraView'
import { ImagePreview } from '@/components/camera/ImagePreview'
import { prepareImageForClaude, fileToImage } from '@/lib/utils/image-utils'

export default function ScanPage() {
  const router = useRouter()
  const camera = useCamera()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [scanning, setScanning] = useState(false)
  const [scanError, setScanError] = useState<string | null>(null)

  function openGallery() {
    fileInputRef.current?.click()
  }

  async function onFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const image = await fileToImage(file)
    camera.setUploadedImage(image)
    // Reset so picking the same file again still fires onChange.
    e.target.value = ''
  }

  async function runScan() {
    if (!camera.capturedImage) return

    if (!navigator.onLine) {
      setScanError('Scanning requires an internet connection.')
      return
    }

    setScanning(true)
    setScanError(null)

    try {
      const { base64, mimeType } = await prepareImageForClaude(camera.capturedImage.blob)

      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64, mimeType })
      })

      const json = await res.json()

      if (!res.ok) {
        throw new Error(json.error ?? 'Menu analysis failed. Please try with a clearer image.')
      }

      router.push(`/scan/result/${json.scanId}`)
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
      setScanning(false)
    }
  }

  return (
    <div className="relative flex min-h-[calc(100dvh-57px)] flex-col">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={onFileSelected}
        className="hidden"
      />

      {camera.state === 'captured' && camera.capturedImage ? (
        <>
          <ImagePreview
            dataUrl={camera.capturedImage.dataUrl}
            onConfirm={runScan}
            onRetake={camera.reset}
            isScanning={scanning}
          />
          {scanError && (
            <div className="absolute inset-x-0 bottom-[140px] z-30 px-5">
              <p className="rounded-lg bg-danger px-3 py-2.5 text-center text-[13px] font-medium text-white">
                {scanError}
              </p>
            </div>
          )}
        </>
      ) : (
        <CameraView
          videoRef={camera.videoRef}
          state={camera.state}
          error={camera.error}
          onStart={camera.startCamera}
          onCapture={camera.capture}
          onUpload={openGallery}
          scansLeft={null}
        />
      )}
    </div>
  )
}
