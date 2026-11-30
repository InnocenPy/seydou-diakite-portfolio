import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../../config/portfolio.config'
import { scrollToSection } from '../../three/controllers/scroll'
import { useUI } from '../../state/uiStore'
import type { SectionId } from '../../types'
import { SoundToggle } from '../ui/SoundToggle'

export function Navbar() {
  const active = useUI((state) => state.activeSection)
  const [open, setOpen] = useState(false)
  const [elevated, setElevated] = useState(false)
  const closeButton = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let last = false
    const onScroll = () => {
      const next = window.scrollY > 24
      if (next !== last) {
        last = next
        setElevated(next)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    previousFocus.current = document.activeElement as HTMLElement | null
    const body = document.body
    const previousOverflow = body.style.overflow
    body.style.overflow = 'hidden'
    closeButton.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const focusable = menu.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable || focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => {
      body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
      const target = previousFocus.current
      previousFocus.current = null
      if (target && document.contains(target)) target.focus()
    }
  }, [open])

  const go = (id: SectionId) => {
    setOpen(false)
    window.setTimeout(() => scrollToSection(id), 20)
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Main navigation"
          className={`mx-auto flex h-14 w-full max-w-[1240px] items-center justify-between rounded-full border px-3 transition-all duration-500 sm:px-4 ${
            elevated
              ? 'border-white/10 bg-midnight/80 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
              : 'border-white/[0.05] bg-midnight/40 backdrop-blur-md'
          }`}
        >
          <a
            href="#hero"
            onClick={(event) => {
              event.preventDefault()
              go('hero')
            }}
            className="group flex items-center gap-3"
            aria-label="Back to introduction"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md border border-cyan/35 bg-cyan/[0.06] font-mono text-[11px] tracking-[0.08em] text-cyan transition group-hover:border-cyan/70">
              {portfolio.monogram}
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
                {portfolio.name}
              </span>
              <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-silver">
                Full-stack developer
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {portfolio.nav.map((item) => {
              const isActive = active === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    go(item.id)
                  }}
                  aria-current={isActive ? 'true' : undefined}
                  className={`nav-link ${isActive ? 'text-paper' : ''}`}
                >
                  <span className="mr-1.5 text-[8px] text-cyan/70">{item.index}</span>
                  {item.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-cyan transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <SoundToggle compact={false} />
            <a
              href="#contact"
              onClick={(event) => {
                event.preventDefault()
                go('contact')
              }}
              className="hidden rounded-full border border-cyan/40 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan transition hover:bg-cyan hover:text-midnight md:inline-flex"
            >
              Let&apos;s talk
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-paper transition hover:border-cyan/50 hover:text-cyan lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-2.5 bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {open ? (
        <div
          ref={menu}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          className="fixed inset-0 z-50 flex animate-fade-in flex-col bg-[#060910]/[0.985] px-6 pb-8 pt-5 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-cyan/35 font-mono text-[11px] text-cyan">
                {portfolio.monogram}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver">
                Navigation
              </span>
            </span>
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-paper hover:border-cyan/50 hover:text-cyan"
              aria-label="Close navigation menu"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-14 flex flex-col">
            {portfolio.nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.id)
                }}
                className="group flex items-baseline justify-between border-b border-white/[0.07] py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] text-cyan/70">{item.index}</span>
                  <span className="font-display text-3xl font-medium tracking-tight text-paper transition group-hover:text-cyan">
                    {item.label}
                  </span>
                </span>
                <span className="font-mono text-xs text-silver transition group-hover:translate-x-1 group-hover:text-cyan" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto space-y-5 pt-10">
            <div className="space-y-1">
              <p className="mono-label text-[9px]">Direct</p>
              <a
                href={`mailto:${portfolio.email}`}
                className="block font-display text-lg text-paper hover:text-cyan"
              >
                {portfolio.email}
              </a>
              <a
                href={`tel:${portfolio.phoneHref}`}
                className="block font-mono text-xs text-silver hover:text-cyan"
              >
                {portfolio.phone}
              </a>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-silver">
                {portfolio.location}
              </span>
              <SoundToggle />
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
