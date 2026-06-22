// Generates the PWA icons referenced by public/manifest.json without any image
// dependency. Draws a brand-green rounded tile with a white camera-lens motif
// and encodes it as a valid PNG using only Node's built-in zlib. These are
// clean placeholders meant to be replaced by a designed asset later.
import { deflateSync } from 'node:zlib'
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ICON_DIR = join(__dirname, '..', 'public', 'icons')

const GREEN = [22, 163, 74] // #16A34A
const WHITE = [255, 255, 255]

function lerp(a, b, t) {
  return a.map((c, i) => Math.round(c + (b[i] - c) * t))
}

function buildPixels(size) {
  const px = Buffer.alloc(size * size * 4)
  const cx = size / 2
  const cy = size / 2
  const radius = size * 0.42 // size of the inner camera-lens motif
  const ring = size * 0.30
  const corner = size * 0.18 // rounded-corner radius of the tile

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4

      // Rounded-corner mask so the tile is not a hard square.
      const dxCorner = Math.max(corner - x, x - (size - corner), 0)
      const dyCorner = Math.max(corner - y, y - (size - corner), 0)
      const outsideCorner =
        Math.sqrt(dxCorner * dxCorner + dyCorner * dyCorner) > corner

      if (outsideCorner) {
        px[i] = 0
        px[i + 1] = 0
        px[i + 2] = 0
        px[i + 3] = 0
        continue
      }

      const d = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2)
      let color = GREEN
      if (d < radius && d > ring) {
        // White lens ring.
        color = WHITE
      } else if (d <= ring) {
        // Inner green lens with a soft white highlight.
        const highlight = Math.max(0, 1 - d / ring) * 0.25
        color = lerp(GREEN, WHITE, highlight)
      }

      px[i] = color[0]
      px[i + 1] = color[1]
      px[i + 2] = color[2]
      px[i + 3] = 255
    }
  }
  return px
}

// --- minimal PNG encoder ---
const CRC_TABLE = (() => {
  const table = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    table[n] = c
  }
  return table
})()

function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.alloc(4)
  lenBuf.writeUInt32BE(data.length, 0)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf])
}

function encodePng(size, pixels) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 6 // color type RGBA
  ihdr[10] = 0
  ihdr[11] = 0
  ihdr[12] = 0

  // Add a filter byte (0 = none) at the start of each scanline.
  const stride = size * 4
  const raw = Buffer.alloc((stride + 1) * size)
  for (let y = 0; y < size; y++) {
    raw[y * (stride + 1)] = 0
    pixels.copy(raw, y * (stride + 1) + 1, y * stride, y * stride + stride)
  }

  return Buffer.concat([
    sig,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ])
}

mkdirSync(ICON_DIR, { recursive: true })
for (const size of [192, 512]) {
  const png = encodePng(size, buildPixels(size))
  writeFileSync(join(ICON_DIR, `icon-${size}.png`), png)
  console.log(`wrote icons/icon-${size}.png (${png.length} bytes)`)
}
