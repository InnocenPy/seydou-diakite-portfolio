import { Suspense, lazy, useEffect, useState } from 'react'
import { detectWebGL } from '../../utils/webgl'
import { setUI } from '../../state/uiStore'

const Experience = lazy(() => import('./Experience'))

/**
 * Static, CSS-only environment used before WebGL boots and when it is not
 * available. Keeps the art direction intact without any 3D dependency.
 */
function FallbackBackdrop() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-midnight">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_38%,rgba(0,212,255,0.16),transparent_45%),radial-gradient(circle_at_18%_80%,rgba(16,24,39,0.9),transparent_60%)]" />
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(0,212,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.16)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(circle_at_60%_50%,black,transparent_75%)]" />
      <div className="absolute left-[72%] top-1/2 h-[46vw] w-[46vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/20" />
      <div className="absolute left-[72%] top-1/2 h-[30vw] w-[30vw] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/30" />
      <div className="absolute left-[72%] top-1/2 h-px w-[42vw] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-cyan/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-midnight to-transparent" />
    </div>
  )
}

export function SceneLayer() {
  const [supported, setSupported] = useState<boolean | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Visitors who ask for less motion get the static art direction instead of
    // a continuously animated 3D scene. It is also the WebGL fallback.
    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ok = !reduceMotion && detectWebGL()
    setSupported(ok)
    setUI({ webgl: ok })
    if (!ok) return

    let idleHandle: number | undefined
    let timeoutHandle: number | undefined
    const start = () => setMounted(true)

    if (typeof window.requestIdleCallback === 'function') {
      idleHandle = window.requestIdleCallback(start, { timeout: 1400 })
    } else {
      timeoutHandle = window.setTimeout(start, 220)
    }

    return () => {
      if (idleHandle !== undefined) window.cancelIdleCallback(idleHandle)
      if (timeoutHandle !== undefined) window.clearTimeout(timeoutHandle)
    }
  }, [])

  return (
    <div
      className="scene-layer pointer-events-auto fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {supported && mounted ? (
        <Suspense fallback={<FallbackBackdrop />}>
          <Experience />
        </Suspense>
      ) : (
        <FallbackBackdrop />
      )}
    </div>
  )
}
