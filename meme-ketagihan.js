// Plugin Neri - Meme Ketagihan - FULL TIMPA FINAL - + REACT + TITIK BALIK
import zlib from 'node:zlib'
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas'

const WIDTH = 1000
const HEIGHT = 720
const TEMPLATE_URL = 'https://u.pone.rs/tcshsouk.jpg'
let cachedTemplate = null
let cachedFontB64 = null
let fontRegistered = false

async function getFontB64() {
  if (cachedFontB64 !== null) return cachedFontB64
  try {
    const res = await fetch('https://raw.githubusercontent.com/XZEERH/KumpulanScraper/main/canvas-memeKetagihan.js')
    if (!res.ok) {
      cachedFontB64 = null
      return null
    }
    const code = await res.text()
    const match = code.match(/FONT_B64\s*=\s*['"`]([^'"`]+)['"`]/)
    cachedFontB64 = match ? match[1] : null
    return cachedFontB64
  } catch {
    cachedFontB64 = null
    return null
  }
}

async function registerFont() {
  if (fontRegistered) return
  try {
    const fontB64 = await getFontB64()
    if (!fontB64) {
      fontRegistered = true
      return
    }
    let buf = Buffer.from(fontB64, 'base64')
    try {
      buf = zlib.brotliDecompressSync(buf)
    } catch {}
    GlobalFonts.registerFromBuffer(buf, { family: 'Roboto' })
    fontRegistered = true
  } catch {
    fontRegistered = true
  }
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ')
  const lines = []
  let line = ''

  for (const word of words) {
    const test = line ? line + ' ' + word : word
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = word
    } else {
      line = test
    }
  }

  if (line) lines.push(line)
  return lines
}

async function makeMeme(judulInput, deskripsiInput) {
  await registerFont()

  if (!cachedTemplate) {
    const res = await fetch(TEMPLATE_URL)
    if (!res.ok) throw new Error('Gagal ambil template: ' + res.status)
    cachedTemplate = Buffer.from(await res.arrayBuffer())
  }

  const canvas = createCanvas(WIDTH, HEIGHT)
  const ctx = canvas.getContext('2d')
  const img = await loadImage(cachedTemplate)
  const scale = Math.max(WIDTH / img.width, HEIGHT / img.height)
  const w = img.width * scale
  const h = img.height * scale

  ctx.drawImage(img, (WIDTH - w) / 2, (HEIGHT - h) / 2, w, h)

  const judulBersih = judulInput.replace(/\?+$/, '').trim()
  const descBersih = deskripsiInput.replace(/\?+$/, '').trim()
  let judulTengah = judulBersih.toUpperCase().startsWith('KETAGIHAN')
    ? judulBersih.toUpperCase().replace(/^KETAGIHAN\s*/, '')
    : judulBersih.toUpperCase()

  if (!judulTengah) judulTengah = judulBersih.toUpperCase()

  ctx.textAlign = 'center'
  ctx.fillStyle = '#fff'
  ctx.font = '900 82px Roboto, Arial, sans-serif'
  let judulLines = wrapText(ctx, judulTengah, WIDTH - 200)
  if (judulLines.length > 2) judulLines = judulLines.slice(0, 2)

  let judulY = judulLines.length === 1 ? 195 : 165
  for (const line of judulLines) {
    ctx.fillText(line, WIDTH / 2, judulY)
    judulY += 85
  }

  ctx.textAlign = 'left'
  const baris1 = 'Apa yang Terjadi Saat Orang Ketagihan'
  const baris2 = descBersih.charAt(0).toUpperCase() + descBersih.slice(1).toLowerCase() + '?'

  ctx.fillStyle = '#020e1f'
  ctx.fillRect(140, 570, 700, 80)
  ctx.fillStyle = '#fff'
  ctx.font = '700 28px Roboto, Arial, sans-serif'
  ctx.fillText(baris1, 140, 613)
  ctx.fillText(baris2, 140, 645)

  ctx.fillStyle = '#020e1f'
  ctx.fillRect(60, 670, 600, 35)
  ctx.font = '400 24px Roboto, Arial, sans-serif'
  ctx.fillStyle = '#aaaaaa'
  ctx.fillText('Kok Bisa?  ▷  2,2 jt  •  1 thn lalu', 140, 695)

  return Buffer.from(await canvas.encode('png'))
}

export default async function generateKetagihan(input) {
  if (typeof input !== 'string' || !input.trim()) {
    throw new Error('Input wajib berisi judul atau judul|deskripsi.')
  }

  const [judul, deskripsiInput] = input.split('|').map(value => value.trim())
  if (!judul) throw new Error('Judul wajib diisi.')
  if (judul.length > 15) {
    throw new Error(`Judul kepanjangan! Max 15 huruf, lu ${judul.length} huruf`)
  }

  return makeMeme(judul, deskripsiInput || judul)
}