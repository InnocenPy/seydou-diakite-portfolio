import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../../hooks/useMediaQuery'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
}

/** Scroll-triggered entrance, disabled under prefers-reduced-motion. */
export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  const element = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    const node = element.current
    if (!node) return
    if (reducedMotion) {
      gsap.set(node, { opacity: 1, y: 0 })
      return
    }

    gsap.set(node, { opacity: 0, y })
    let revealed = false
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || revealed) continue
          revealed = true
          gsap.to(node, {
            opacity: 1,
            y: 0,
            duration: 0.95,
            delay,
            ease: 'power3.out',
            clearProps: 'transform',
          })
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    observer.observe(node)

    return () => {
      observer.disconnect()
      gsap.killTweensOf(node)
    }
  }, [delay, y, reducedMotion])

  return (
    <div ref={element} className={className}>
      {children}
    </div>
  )
}
