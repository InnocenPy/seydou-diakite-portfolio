import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { portfolio } from '../../config/portfolio.config'
import { useReducedMotion } from '../../hooks/useMediaQuery'
import { scrollToSection } from '../../three/controllers/scroll'
import { publicUrl } from '../../utils/assets'
import { ScrollCue } from '../ui/ScrollCue'

export function Hero() {
  const scope = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useLayoutEffect(() => {
    if (reducedMotion || !scope.current) return
    const context = gsap.context(() => {
      // Explicit from/to values: `from` reads the end value from computed
      // styles, which CSS transitions (opacity/transform) can corrupt.
      gsap.fromTo(
        '[data-hero-line]',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.15,
          stagger: 0.1,
          delay: 1.2,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      )
      gsap.fromTo(
        '[data-hero-actions]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay: 1.85,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      )
      gsap.fromTo(
        '[data-hero-meta]',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay: 2.05,
          ease: 'power2.out',
          clearProps: 'transform',
        },
      )
    }, scope)
    return () => context.revert()
  }, [reducedMotion])

  return (
    <section
      id="hero"
      ref={scope}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-28 pt-32 md:pb-24 md:pt-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-midnight via-midnight/80 to-transparent md:via-midnight/45" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-midnight to-transparent" />

      <div className="shell relative z-10">
        <div className="pointer-events-auto max-w-3xl">
          <div data-hero-line className="flex flex-wrap items-center gap-3">
            <span className="h-px w-9 bg-cyan/60" aria-hidden="true" />
            <p className="mono-label text-cyan">Portfolio — 2026</p>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <p className="mono-label hidden text-silver/80 sm:block">{portfolio.location}</p>
          </div>

          <h1
            id="hero-title"
            className="mt-6 font-display font-medium leading-[0.85] tracking-[-0.045em]"
          >
            <span
              data-hero-line
              className="block text-[clamp(3.3rem,10.8vw,8rem)] text-paper"
            >
              {portfolio.firstName}
            </span>
            <span
              data-hero-line
              className="block bg-gradient-to-r from-paper via-paper to-silver bg-clip-text text-[clamp(3.3rem,10.8vw,8rem)] text-transparent"
            >
              {portfolio.lastName}
            </span>
          </h1>

          <div data-hero-line className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper">
              {portfolio.role}
            </p>
            <span className="h-px w-6 bg-white/20" aria-hidden="true" />
            <p className="mono-label text-silver">Web &amp; mobile applications</p>
          </div>

          <p
            data-hero-line
            className="mt-5 max-w-md font-display text-lg leading-snug text-paper/75 sm:text-xl"
          >
            {portfolio.baseline}
          </p>

          <div data-hero-actions className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('work')
              }}
              className="btn-primary"
            >
              Explore selected work
              <span aria-hidden="true">↘</span>
            </a>
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                scrollToSection('contact')
              }}
              className="btn-ghost"
            >
              Start a conversation
            </a>
            <a
              href={publicUrl(portfolio.cv.href)}
              download={portfolio.cv.fileName}
              className="group inline-flex items-center gap-2 rounded-full px-2 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-silver transition hover:text-cyan"
            >
              {portfolio.cv.label}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              >
                ↓
              </span>
              <span className="sr-only">— PDF document</span>
            </a>
          </div>

          <div
            data-hero-meta
            className="mt-12 flex max-w-md flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5"
          >
            <span className="mono-label text-[9px]">
              Bamako, Mali
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" aria-hidden="true" />
            <span className="mono-label text-[9px]">
              French · English · Bambara
            </span>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-8 right-8 z-10 hidden text-right md:block">
        <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-silver/60">
          Scene 00 / Entry
        </p>
        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.24em] text-cyan/70">
          The digital architect
        </p>
      </div>

      <ScrollCue />
    </section>
  )
}
