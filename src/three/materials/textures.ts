import * as THREE from 'three'
import type { MotifKey, Project } from '../../types'
import { motifs } from '../../visuals/motifs'

let glowTexture: THREE.Texture | null = null

/** Soft radial halo reused by every glow sprite in the scene. */
export function getGlowTexture(): THREE.Texture {
  if (glowTexture) return glowTexture
  const size = 256
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    )
    gradient.addColorStop(0, 'rgba(255,255,255,1)')
    gradient.addColorStop(0.18, 'rgba(255,255,255,0.55)')
    gradient.addColorStop(0.45, 'rgba(255,255,255,0.14)')
    gradient.addColorStop(1, 'rgba(255,255,255,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
  }
  glowTexture = new THREE.CanvasTexture(canvas)
  glowTexture.colorSpace = THREE.SRGBColorSpace
  glowTexture.needsUpdate = true
  return glowTexture
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
): void {
  let cursor = x
  for (const character of text) {
    ctx.fillText(character, cursor, y)
    cursor += ctx.measureText(character).width + spacing
  }
}

function drawMotif(
  ctx: CanvasRenderingContext2D,
  motif: MotifKey,
  accent: string,
): void {
  const spec = motifs[motif]
  ctx.save()
  ctx.lineWidth = 1.4
  ctx.strokeStyle = accent
  ctx.fillStyle = accent
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  for (const rect of spec.rects ?? []) {
    ctx.globalAlpha = rect.opacity ?? 0.7
    if (rect.fill) {
      ctx.globalAlpha = (rect.opacity ?? 0.7) * 0.14
      ctx.fillRect(rect.x, rect.y, rect.w, rect.h)
    }
    ctx.globalAlpha = (rect.opacity ?? 0.7) * 0.9
    ctx.strokeRect(rect.x, rect.y, rect.w, rect.h)
  }

  for (const item of spec.lines ?? []) {
    ctx.globalAlpha = item.opacity ?? 0.7
    ctx.setLineDash(item.dashed ? [3, 6] : [])
    ctx.beginPath()
    ctx.moveTo(item.x1, item.y1)
    ctx.lineTo(item.x2, item.y2)
    ctx.stroke()
  }

  for (const circle of spec.circles ?? []) {
    ctx.globalAlpha = circle.opacity ?? 0.7
    ctx.setLineDash(circle.dashed ? [4, 7] : [])
    ctx.beginPath()
    ctx.arc(circle.cx, circle.cy, circle.r, 0, Math.PI * 2)
    if (circle.fill) {
      ctx.globalAlpha = (circle.opacity ?? 0.7) * 0.12
      ctx.fill()
      ctx.globalAlpha = circle.opacity ?? 0.7
    }
    ctx.stroke()
  }

  for (const arc of spec.arcs ?? []) {
    ctx.globalAlpha = arc.opacity ?? 0.6
    ctx.setLineDash(arc.dashed ? [3, 8] : [])
    ctx.beginPath()
    ctx.arc(arc.cx, arc.cy, arc.r, arc.start, arc.end)
    ctx.stroke()
  }

  for (const dot of spec.dots ?? []) {
    ctx.globalAlpha = dot.opacity ?? 1
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2)
    ctx.fill()
  }

  ctx.restore()
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const next = current ? `${current} ${word}` : word
    if (ctx.measureText(next).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = next
    }
  }
  if (current) lines.push(current)
  return lines.slice(0, 2)
}

/**
 * Builds a unique display panel for a project from its data only.
 * The same motif system powers the DOM artwork, so new projects stay coherent.
 */
export function createProjectTexture(project: Project): THREE.CanvasTexture {
  const width = 640
  const height = 920
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas)
    return fallback
  }

  const accent = project.accent

  const background = ctx.createLinearGradient(0, 0, width, height)
  background.addColorStop(0, '#0C1320')
  background.addColorStop(0.55, '#080D16')
  background.addColorStop(1, '#060910')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, width, height)

  ctx.strokeStyle = 'rgba(137,149,167,0.06)'
  ctx.lineWidth = 1
  for (let x = 40; x < width; x += 40) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  for (let y = 40; y < height; y += 40) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(0,0,0,0.22)'
  for (let y = 0; y < height; y += 4) {
    ctx.fillRect(0, y, width, 1)
  }

  ctx.strokeStyle = 'rgba(0,212,255,0.35)'
  ctx.lineWidth = 1
  ctx.strokeRect(28.5, 28.5, width - 57, height - 57)

  ctx.strokeStyle = 'rgba(0,212,255,0.85)'
  ctx.lineWidth = 2
  const corners: Array<[number, number, number, number]> = [
    [28, 28, 1, 1],
    [width - 28, 28, -1, 1],
    [28, height - 28, 1, -1],
    [width - 28, height - 28, -1, -1],
  ]
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath()
    ctx.moveTo(cx + dx * 22, cy)
    ctx.lineTo(cx, cy)
    ctx.lineTo(cx, cy + dy * 22)
    ctx.stroke()
  }

  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '500 14px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = '#8995A7'
  drawSpacedText(ctx, 'PROJECT', 52, 80, 3.2)

  ctx.textAlign = 'right'
  ctx.font = '700 96px "Space Grotesk Variable", "Segoe UI", sans-serif'
  ctx.fillStyle = 'rgba(0,212,255,0.16)'
  ctx.fillText(project.index, 592, 112)

  ctx.strokeStyle = 'rgba(137,149,167,0.28)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(52, 132)
  ctx.lineTo(588, 132)
  ctx.stroke()

  ctx.save()
  ctx.translate(60, 224)
  ctx.scale(1.3, 1.3)
  drawMotif(ctx, project.motif, accent)
  ctx.restore()

  ctx.textAlign = 'left'
  ctx.fillStyle = accent
  ctx.fillRect(52, 652, 28, 2)

  let titleSize = 42
  ctx.font = `600 ${titleSize}px "Space Grotesk Variable", "Segoe UI", sans-serif`
  while (ctx.measureText(project.title).width > 532 && titleSize > 26) {
    titleSize -= 2
    ctx.font = `600 ${titleSize}px "Space Grotesk Variable", "Segoe UI", sans-serif`
  }
  ctx.fillStyle = '#F5F7FA'
  ctx.fillText(project.title, 52, 700)

  ctx.font = '500 15px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = accent
  const categoryLines = wrapLines(ctx, project.category.toUpperCase(), 532)
  categoryLines.forEach((line, index) => {
    ctx.fillText(line, 52, 734 + index * 22)
  })

  ctx.font = '400 14px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = '#8995A7'
  const stack =
    project.technologies.length > 0
      ? project.technologies.join('  ·  ')
      : 'STACK — NOT LISTED'
  ctx.fillText(stack, 52, 792)

  ctx.strokeStyle = 'rgba(137,149,167,0.24)'
  ctx.beginPath()
  ctx.moveTo(52, 820)
  ctx.lineTo(588, 820)
  ctx.stroke()

  ctx.font = '400 11px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = '#8995A7'
  drawSpacedText(ctx, 'SEYDOU DIAKITE', 52, 850, 2.2)
  ctx.textAlign = 'right'
  drawSpacedText(ctx, 'DIGITAL ARCHITECT', 588 - 150, 850, 2.2)

  const barcodeSeed = Number(project.index) || 1
  ctx.fillStyle = 'rgba(0,212,255,0.45)'
  for (let i = 0; i < 26; i += 1) {
    const barWidth = (barcodeSeed + i * 7) % 3 === 0 ? 2 : 1
    ctx.fillRect(52 + i * 6, 866, barWidth, 18)
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4
  texture.needsUpdate = true
  return texture
}
