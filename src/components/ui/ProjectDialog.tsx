import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { projectById, projects } from '../../config/projects.config'
import { closeProject, openProject, useUI } from '../../state/uiStore'
import { playBlip } from '../../services/audio'
import { MotifArt } from './MotifArt'

export function ProjectDialog() {
  const activeId = useUI((state) => state.activeProject)
  const project = projectById(activeId)
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)

  const index = project ? projects.findIndex((item) => item.id === project.id) : -1
  const previous =
    index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : null
  const next = index >= 0 ? projects[(index + 1) % projects.length] : null

  // Navigation targets are read from a ref so moving between projects does not
  // re-run the open/close lifecycle (scroll lock + focus restoration).
  const navigation = useRef({ previous, next })
  navigation.current = { previous, next }

  const open = activeId !== null

  useEffect(() => {
    if (!open) return

    previousFocus.current = document.activeElement as HTMLElement | null
    closeButton.current?.focus()

    const body = document.body
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
      const target = previousFocus.current
      previousFocus.current = null
      if (target && document.contains(target)) target.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeProject()
        return
      }
      const { previous: previousProject, next: nextProject } = navigation.current
      if (event.key === 'ArrowRight' && nextProject) {
        playBlip(720, 0.07, 0.03)
        openProject(nextProject.id)
        return
      }
      if (event.key === 'ArrowLeft' && previousProject) {
        playBlip(640, 0.07, 0.03)
        openProject(previousProject.id)
        return
      }
      if (event.key !== 'Tab') return

      const focusable = panel.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])',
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

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  if (!project) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-midnight/85 p-3 backdrop-blur-md sm:items-center sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeProject()
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        aria-describedby="project-dialog-description"
        className="relative my-auto max-h-[calc(100svh-1.5rem)] w-full max-w-5xl animate-dialog-in overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#080D16] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]"
      >
        <button
          ref={closeButton}
          type="button"
          onClick={closeProject}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-midnight/80 text-silver backdrop-blur transition hover:border-cyan/50 hover:text-cyan sm:right-6 sm:top-6"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>

        <div className="grid md:grid-cols-[1.02fr_1fr]">
          <div className="relative min-h-[260px] border-b border-white/[0.07] p-6 md:min-h-full md:border-b-0 md:border-r md:p-8">
            <div
              aria-hidden="true"
              className="absolute inset-0 text-cyan [background-image:linear-gradient(rgba(0,212,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.12)_1px,transparent_1px)] [background-size:28px_28px] opacity-25"
            />
            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between gap-4 pr-10">
                <span className="mono-label text-cyan">Fig. {project.index}</span>
                <span className="max-w-[60%] text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-silver">
                  {project.category}
                </span>
              </div>

              <MotifArt
                motif={project.motif}
                animate
                className="my-auto h-44 w-full py-4 text-cyan md:h-64"
              />

              <div className="flex items-center justify-between border-t border-white/[0.08] pt-3">
                <span className="mono-label text-[8px]">The digital architect</span>
                <span className="mono-label text-[8px] text-cyan/70">
                  SD / {project.index}
                </span>
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8">
            <div className="pr-10">
              <p className="mono-label text-[8px] text-cyan/80">
                Selected project
              </p>
              <h2
                id="project-dialog-title"
                className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-medium leading-none tracking-[-0.03em] text-paper"
              >
                {project.title}
              </h2>
            </div>

            <p className="mt-3 font-display text-lg leading-snug text-paper/80">
              {project.summary}
            </p>

            <p
              id="project-dialog-description"
              className="mt-4 text-[13px] leading-relaxed text-silver"
            >
              {project.description}
            </p>

            <div className="mt-6">
              <p className="mono-label text-[8px]">Technologies</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.technologies.length > 0 ? (
                  project.technologies.map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-silver/50">
                    Not listed in this record
                  </span>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="mono-label text-[8px] text-cyan/80">Project note</p>
              <p className="mt-2 text-[11px] leading-relaxed text-silver">
                {project.link
                  ? 'A public reference is available for this project.'
                  : 'Professional project — no public URL is available. This detail view is the deliverable instead of an invented external link.'}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (!previous) return
                    playBlip(640, 0.07, 0.03)
                    openProject(previous.id)
                  }}
                  aria-label={`Previous project: ${previous?.title ?? ''}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 font-mono text-xs text-silver transition hover:border-cyan/50 hover:text-cyan"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!next) return
                    playBlip(720, 0.07, 0.03)
                    openProject(next.id)
                  }}
                  aria-label={`Next project: ${next?.title ?? ''}`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 font-mono text-xs text-silver transition hover:border-cyan/50 hover:text-cyan"
                >
                  →
                </button>
              </div>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-silver">
                {project.index} / {String(projects.length).padStart(2, '0')}
              </span>
            </div>

            <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-silver/50">
              Esc to close · ← → to browse
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
