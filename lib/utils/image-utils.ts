export async function prepareImageForClaude(blob: Blob): Promise<{
  base64: string
  mimeType: 'image/jpeg'
  sizeKb: number
}> {
  // Max dimension: 1600px — enough for Claude to read menu text clearly
  const MAX_DIMENSION = 1600
  const TARGET_QUALITY = 0.82

  const imageBitmap = await createImageBitmap(blob)
  const canvas = document.createElement('canvas')

  let { width, height } = imageBitmap
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    const ratio = Math.min(MAX_DIMENSION / width, MAX_DIMENSION / height)
    width = Math.round(width * ratio)
    height = Math.round(height * ratio)
  }

  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(imageBitmap, 0, 0, width, height)

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      async (resizedBlob) => {
        if (!resizedBlob) {
          reject(new Error('Image processing failed'))
          return
        }
        const arrayBuffer = await resizedBlob.arrayBuffer()
        const base64 = btoa(
          new Uint8Array(arrayBuffer).reduce(
            (data, byte) => data + String.fromCharCode(byte),
            ''
          )
        )
        resolve({
          base64,
          mimeType: 'image/jpeg',
          sizeKb: Math.round(resizedBlob.size / 1024)
        })
      },
      'image/jpeg',
      TARGET_QUALITY
    )
  })
}

// Turn a File chosen from the gallery into the same shape the camera produces.
export async function fileToImage(file: File): Promise<{
  dataUrl: string
  blob: Blob
  mimeType: string
}> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Could not read the selected file'))
    reader.readAsDataURL(file)
  })

  return { dataUrl, blob: file, mimeType: file.type || 'image/jpeg' }
}
