import { portfolio } from '../../config/portfolio.config'
import { setUI } from '../../state/uiStore'
import type { SectionId } from '../../types'

const SECTION_IDS = portfolio.sectionOrder

/**
 * Mutable scroll snapshot shared between the DOM and the render loop.
 * Keeping it outside React avoids re-rendering the whole page on every frame.
 */
export const scrollState = {
  /** Smoothed station progress (0 → 5). */
  current: 0,
  /** Raw station progress derived from native scroll. */
  target: 0,
  /** Raw document progress (0 → 1), used by the progress bar. */
  raw: 0,
  activeIndex: 0,
  active: 'hero' as SectionId,
  pointerX: 0,
  pointerY: 0,
  smoothPointerX: 0,
  smoothPointerY: 0,
  reduced: false,
  viewportHeight: 1,
  docMax: 1,
  tops: [] as number[],
}

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value))

const smoothstep = (t: number): number => t * t * (3 - 2 * t)

/**
 * Camera progress: hold on a station for most of a section, then fly to the
 * next one over the last 0.8 viewport of scroll before its top edge arrives.
 */
function resolveStation(scrollY: number): number {
  const { tops, viewportHeight } = scrollState
  if (tops.length < 2) return 0
  const window = viewportHeight * 0.8
  let target = 0
  for (let i = 0; i < tops.length - 1; i += 1) {
    const end = tops[i + 1]
    const start = end - window
    if (scrollY <= start) {
      target = i
      break
    }
    if (scrollY < end) {
      target = i + smoothstep((scrollY - start) / Math.max(1, end - start))
      break
    }
    target = i + 1
  }
  return target
}

let cleanup: (() => void) | null = null

export function initScroll(): () => void {
  cleanup?.()

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  scrollState.reduced = reduceQuery.matches

  let frame = 0
  let resizeTimer: number | null = null

  const update = (): void => {
    const scrollY = window.scrollY
    const { viewportHeight, docMax, tops } = scrollState
    scrollState.raw = clamp(scrollY / Math.max(1, docMax), 0, 1)
    scrollState.target = resolveStation(scrollY)

    let activeIndex = 0
    for (let i = 0; i < tops.length; i += 1) {
      if (scrollY + viewportHeight * 0.45 >= tops[i]) activeIndex = i
    }
    if (activeIndex !== scrollState.activeIndex) {
      scrollState.activeIndex = activeIndex
      const active = SECTION_IDS[activeIndex] ?? 'hero'
      scrollState.active = active
      setUI({ activeSection: active })
    }

    document.documentElement.style.setProperty(
      '--scroll-progress',
      scrollState.raw.toFixed(4),
    )
  }

  const measure = (): void => {
    const vh = window.innerHeight
    scrollState.viewportHeight = vh
    scrollState.docMax = Math.max(
      1,
      document.documentElement.scrollHeight - vh,
    )
    scrollState.tops = SECTION_IDS.map((id) => {
      const element = document.getElementById(id)
      if (!element) return 0
      return Math.round(element.getBoundingClientRect().top + window.scrollY)
    })
    scrollState.current = resolveStation(window.scrollY)
    update()
  }

  const onScroll = (): void => {
    if (frame !== 0) return
    frame = window.requestAnimationFrame(() => {
      frame = 0
      update()
    })
  }

  const onResize = (): void => {
    if (resizeTimer !== null) window.clearTimeout(resizeTimer)
    resizeTimer = window.setTimeout(() => {
      resizeTimer = null
      measure()
    }, 140)
  }

  const onReduceChange = (): void => {
    scrollState.reduced = reduceQuery.matches
    if (scrollState.reduced) scrollState.current = scrollState.target
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  window.addEventListener('orientationchange', onResize)
  reduceQuery.addEventListener('change', onReduceChange)

  const observer =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => onResize())
      : null
  observer?.observe(document.body)

  measure()
  scrollState.current = scrollState.target
  void document.fonts?.ready.then(() => measure())

  cleanup = () => {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    window.removeEventListener('orientationchange', onResize)
    reduceQuery.removeEventListener('change', onReduceChange)
    observer?.disconnect()
    if (frame !== 0) window.cancelAnimationFrame(frame)
    if (resizeTimer !== null) window.clearTimeout(resizeTimer)
    cleanup = null
  }

  return cleanup
}

export function scrollToSection(id: SectionId): void {
  const element = document.getElementById(id)
  if (!element) return
  const top = id === 'hero' ? 0 : element.getBoundingClientRect().top + window.scrollY
  window.scrollTo({
    top,
    behavior: scrollState.reduced ? 'auto' : 'smooth',
  })
}
