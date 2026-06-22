import { useState, useRef, useCallback } from 'react'

type CameraState = 'idle' | 'requesting' | 'active' | 'captured' | 'error'

export interface CapturedImage {
  dataUrl: string
  blob: Blob
  mimeType: string
}

export function useCamera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [state, setState] = useState<CameraState>('idle')
  const [capturedImage, setCapturedImage] = useState<CapturedImage | null>(null)
  const [error, setError] = useState<string | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }, [])

  const startCamera = useCallback(async () => {
    setState('requesting')
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment', // rear camera on mobile
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        }
      })

      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        await videoRef.current.play()
      }
      setState('active')
    } catch (err) {
      if (err instanceof DOMException && err.name === 'NotAllowedError') {
        setError(
          'Camera permission denied. Please allow camera access in your browser settings.'
        )
      } else {
        setError('Could not access the camera. Please try again.')
      }
      setState('error')
    }
  }, [])

  const capture = useCallback(() => {
    if (!videoRef.current || state !== 'active') return

    const canvas = document.createElement('canvas')
    const video = videoRef.current
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.drawImage(video, 0, 0)

    // Compress to JPEG at 85% quality — reduces API cost without losing readability
    canvas.toBlob(
      (blob) => {
        if (!blob) return
        const reader = new FileReader()
        reader.onloadend = () => {
          setCapturedImage({
            dataUrl: reader.result as string,
            blob,
            mimeType: 'image/jpeg'
          })
          setState('captured')
          stopCamera()
        }
        reader.readAsDataURL(blob)
      },
      'image/jpeg',
      0.85
    )
  }, [state, stopCamera])

  // Used by the "upload from gallery" path — bypasses the live camera entirely.
  const setUploadedImage = useCallback(
    (image: CapturedImage) => {
      stopCamera()
      setCapturedImage(image)
      setState('captured')
    },
    [stopCamera]
  )

  const reset = useCallback(() => {
    stopCamera()
    setCapturedImage(null)
    setError(null)
    setState('idle')
  }, [stopCamera])

  return {
    videoRef,
    state,
    capturedImage,
    error,
    startCamera,
    capture,
    stopCamera,
    setUploadedImage,
    reset
  }
}
