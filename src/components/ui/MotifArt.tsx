import { motifs } from '../../visuals/motifs'
import type { MotifArc } from '../../visuals/motifs'
import type { MotifKey } from '../../types'

function polar(cx: number, cy: number, r: number, angle: number): { x: number; y: number } {
  return { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r }
}

function arcPath(arc: MotifArc): string {
  const start = polar(arc.cx, arc.cy, arc.r, arc.start)
  const end = polar(arc.cx, arc.cy, arc.r, arc.end)
  const largeArc = Math.abs(arc.end - arc.start) > Math.PI ? 1 : 0
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${arc.r} ${arc.r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

interface MotifArtProps {
  motif: MotifKey
  className?: string
  animate?: boolean
}

/** Original, procedural blueprint artwork — no external assets. */
export function MotifArt({ motif, className = '', animate = false }: MotifArtProps) {
  const spec = motifs[motif]
  return (
    <svg
      viewBox="0 0 400 240"
      aria-hidden="true"
      focusable="false"
      className={`${className} ${animate ? 'motif-live' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {spec.rects?.map((rect, index) => (
        <rect
          key={`r-${index}`}
          x={rect.x}
          y={rect.y}
          width={rect.w}
          height={rect.h}
          rx={rect.rx ?? 0}
          fill="currentColor"
          fillOpacity={rect.fill ? 0.1 : 0.02}
          strokeOpacity={rect.opacity ?? 0.7}
        />
      ))}

      {spec.lines?.map((item, index) => (
        <line
          key={`l-${index}`}
          x1={item.x1}
          y1={item.y1}
          x2={item.x2}
          y2={item.y2}
          strokeOpacity={item.opacity ?? 0.7}
          strokeDasharray={item.dashed ? '3 6' : undefined}
        />
      ))}

      {spec.circles?.map((circle, index) => (
        <circle
          key={`c-${index}`}
          cx={circle.cx}
          cy={circle.cy}
          r={circle.r}
          fill="currentColor"
          fillOpacity={circle.fill ? 0.08 : 0}
          strokeOpacity={circle.opacity ?? 0.7}
          strokeDasharray={circle.dashed ? '4 7' : undefined}
        />
      ))}

      {spec.arcs?.map((arc, index) => (
        <path
          key={`a-${index}`}
          d={arcPath(arc)}
          strokeOpacity={arc.opacity ?? 0.6}
          strokeDasharray={arc.dashed ? '3 8' : undefined}
        />
      ))}

      {spec.dots?.map((dot, index) => (
        <circle
          key={`d-${index}`}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill="currentColor"
          fillOpacity={dot.opacity ?? 1}
          stroke="none"
        />
      ))}
    </svg>
  )
}
