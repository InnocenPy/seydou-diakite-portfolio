import type { MotifKey } from '../types'

export interface MotifLine {
  x1: number
  y1: number
  x2: number
  y2: number
  opacity?: number
  dashed?: boolean
}

export interface MotifCircle {
  cx: number
  cy: number
  r: number
  opacity?: number
  dashed?: boolean
  fill?: boolean
}

export interface MotifRect {
  x: number
  y: number
  w: number
  h: number
  rx?: number
  opacity?: number
  fill?: boolean
}

export interface MotifDot {
  x: number
  y: number
  r: number
  opacity?: number
}

export interface MotifArc {
  cx: number
  cy: number
  r: number
  start: number
  end: number
  opacity?: number
  dashed?: boolean
}

export interface MotifSpec {
  lines?: MotifLine[]
  circles?: MotifCircle[]
  rects?: MotifRect[]
  dots?: MotifDot[]
  arcs?: MotifArc[]
}

const line = (x1: number, y1: number, x2: number, y2: number, opacity = 0.75): MotifLine => ({
  x1,
  y1,
  x2,
  y2,
  opacity,
})

const ledgerDocs: MotifRect[] = [
  { x: 52, y: 38, w: 126, h: 150, rx: 4, opacity: 0.35 },
  { x: 72, y: 54, w: 126, h: 150, rx: 4, opacity: 0.55 },
  { x: 92, y: 70, w: 126, h: 150, rx: 4, opacity: 0.95 },
]

const ledgerLines: MotifLine[] = [
  line(110, 104, 196, 104, 0.8),
  line(110, 122, 196, 122, 0.6),
  line(110, 140, 180, 140, 0.6),
  line(110, 158, 190, 158, 0.5),
  line(110, 190, 150, 190, 0.9),
]

const ledgerBars: MotifRect[] = [
  { x: 262, y: 150, w: 18, h: 40, opacity: 0.5, fill: true },
  { x: 292, y: 118, w: 18, h: 72, opacity: 0.7, fill: true },
  { x: 322, y: 134, w: 18, h: 56, opacity: 0.55, fill: true },
  { x: 352, y: 92, w: 18, h: 98, opacity: 0.9, fill: true },
]

const mapLines: MotifLine[] = [
  line(58, 122, 92, 68, 0.4),
  line(92, 68, 158, 52, 0.4),
  line(158, 52, 214, 82, 0.4),
  line(214, 82, 252, 66, 0.4),
  line(252, 66, 304, 108, 0.4),
  line(304, 108, 288, 166, 0.4),
  line(288, 166, 224, 192, 0.4),
  line(224, 192, 152, 182, 0.4),
  line(152, 182, 96, 154, 0.4),
  line(96, 154, 58, 122, 0.4),
  line(126, 96, 202, 128, 0.7),
  line(202, 128, 268, 148, 0.7),
  line(158, 52, 202, 128, 0.5),
  line(202, 128, 214, 82, 0.5),
  line(40, 80, 360, 80, 0.1),
  line(40, 140, 360, 140, 0.1),
  line(120, 30, 120, 210, 0.1),
  line(260, 30, 260, 210, 0.1),
]

const clockTicks = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2
  return line(
    170 + Math.cos(angle) * 62,
    120 + Math.sin(angle) * 62,
    170 + Math.cos(angle) * 74,
    120 + Math.sin(angle) * 74,
    index % 3 === 0 ? 0.95 : 0.4,
  )
})

const buildingWindows: MotifLine[] = []
for (const tower of [
  { x: 70, y: 70, w: 60, h: 130 },
  { x: 145, y: 40, w: 75, h: 160 },
  { x: 235, y: 95, w: 55, h: 105 },
]) {
  for (let row = 1; row <= 4; row += 1) {
    const y = tower.y + (tower.h / 5) * row
    buildingWindows.push(line(tower.x + 8, y, tower.x + tower.w - 8, y, 0.3))
  }
  buildingWindows.push(line(tower.x + tower.w / 2, tower.y + 8, tower.x + tower.w / 2, tower.y + tower.h - 8, 0.3))
}

const shopCards: MotifRect[] = [
  { x: 48, y: 66, w: 82, h: 112, rx: 4, opacity: 0.7 },
  { x: 146, y: 48, w: 82, h: 130, rx: 4, opacity: 0.9 },
  { x: 244, y: 80, w: 82, h: 98, rx: 4, opacity: 0.55 },
]

const networkNodes: MotifDot[] = [
  { x: 200, y: 120, r: 13 },
  { x: 88, y: 66, r: 6 },
  { x: 118, y: 178, r: 6 },
  { x: 282, y: 58, r: 6 },
  { x: 318, y: 152, r: 6 },
  { x: 248, y: 202, r: 6 },
  { x: 62, y: 136, r: 6 },
]

const networkLines: MotifLine[] = [
  line(200, 120, 88, 66, 0.5),
  line(200, 120, 118, 178, 0.5),
  line(200, 120, 282, 58, 0.5),
  line(200, 120, 318, 152, 0.5),
  line(200, 120, 248, 202, 0.5),
  line(200, 120, 62, 136, 0.5),
  line(88, 66, 282, 58, 0.2),
  line(118, 178, 248, 202, 0.2),
  line(62, 136, 318, 152, 0.2),
]

export const motifs: Record<MotifKey, MotifSpec> = {
  ledger: {
    rects: [...ledgerDocs, ...ledgerBars],
    lines: ledgerLines,
    circles: [{ cx: 272, cy: 58, r: 15, opacity: 0.9 }],
    dots: [
      { x: 262, y: 58, r: 2 },
      { x: 270, y: 58, r: 2 },
      { x: 278, y: 58, r: 2 },
    ],
    arcs: [
      { cx: 272, cy: 58, r: 26, start: -Math.PI / 2, end: Math.PI * 1.1, opacity: 0.3, dashed: true },
    ],
  },
  map: {
    lines: mapLines,
    dots: [
      { x: 92, y: 68, r: 4 },
      { x: 158, y: 52, r: 4 },
      { x: 214, y: 82, r: 4 },
      { x: 252, y: 66, r: 4 },
      { x: 304, y: 108, r: 4 },
      { x: 288, y: 166, r: 4 },
      { x: 224, y: 192, r: 4 },
      { x: 152, y: 182, r: 4 },
      { x: 96, y: 154, r: 4 },
      { x: 202, y: 128, r: 7 },
    ],
    circles: [
      { cx: 202, cy: 128, r: 22, dashed: true, opacity: 0.5 },
      { cx: 268, cy: 148, r: 12, dashed: true, opacity: 0.7 },
    ],
  },
  clock: {
    circles: [
      { cx: 170, cy: 120, r: 86, dashed: true, opacity: 0.35 },
      { cx: 170, cy: 120, r: 72, opacity: 0.9 },
    ],
    lines: [
      ...clockTicks,
      line(170, 120, 170, 66, 0.95),
      line(170, 120, 214, 138, 0.7),
      line(170, 120, 122, 96, 0.4),
    ],
    dots: [{ x: 170, y: 120, r: 4 }],
    arcs: [
      { cx: 170, cy: 120, r: 96, start: Math.PI * 0.15, end: Math.PI * 0.8, opacity: 0.6 },
      { cx: 170, cy: 120, r: 44, start: Math.PI * 1.1, end: Math.PI * 1.85, opacity: 0.5, dashed: true },
    ],
    rects: [
      { x: 292, y: 92, w: 56, h: 10, opacity: 0.8, fill: true },
      { x: 292, y: 114, w: 40, h: 10, opacity: 0.5, fill: true },
      { x: 292, y: 136, w: 48, h: 10, opacity: 0.3, fill: true },
    ],
  },
  building: {
    rects: [
      { x: 70, y: 70, w: 60, h: 130, opacity: 0.8 },
      { x: 145, y: 40, w: 75, h: 160, opacity: 0.95 },
      { x: 235, y: 95, w: 55, h: 105, opacity: 0.6 },
    ],
    lines: [
      ...buildingWindows,
      line(50, 200, 350, 200, 0.6),
      line(182, 40, 182, 18, 0.9),
      line(50, 200, 70, 200, 0.3),
    ],
    dots: [{ x: 182, y: 16, r: 3 }],
    circles: [{ cx: 300, cy: 52, r: 18, dashed: true, opacity: 0.35 }],
  },
  shop: {
    rects: shopCards,
    circles: [
      { cx: 89, cy: 100, r: 18, opacity: 0.7 },
      { cx: 187, cy: 86, r: 22, opacity: 0.9 },
      { cx: 285, cy: 112, r: 15, opacity: 0.5 },
    ],
    lines: [
      line(60, 146, 118, 146, 0.5),
      line(60, 158, 100, 158, 0.3),
      line(158, 138, 216, 138, 0.5),
      line(158, 150, 196, 150, 0.3),
      line(256, 152, 314, 152, 0.5),
      line(340, 40, 340, 200, 0.15),
    ],
    dots: [
      { x: 96, y: 130, r: 2 },
      { x: 194, y: 118, r: 2 },
      { x: 292, y: 140, r: 2 },
    ],
  },
  network: {
    circles: [
      { cx: 200, cy: 120, r: 48, dashed: true, opacity: 0.3 },
      { cx: 200, cy: 120, r: 92, dashed: true, opacity: 0.18 },
    ],
    lines: networkLines,
    dots: networkNodes,
  },
}
