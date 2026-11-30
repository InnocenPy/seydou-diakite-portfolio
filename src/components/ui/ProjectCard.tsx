import type { Project } from '../../types'
import { openProject, setUI } from '../../state/uiStore'
import { playBlip } from '../../services/audio'
import { MotifArt } from '../ui/MotifArt'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const highlight = () => setUI({ hoveredProject: project.id })
  const clear = () => setUI({ hoveredProject: null })

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onMouseEnter={highlight}
      onMouseLeave={clear}
      onFocus={highlight}
      onBlur={clear}
      onClick={() => {
        playBlip(680, 0.09, 0.035)
        openProject(project.id)
      }}
      className="glass-card group flex h-full flex-col p-4 text-left"
    >
      <span className="relative block h-32 overflow-hidden rounded-lg border border-white/[0.06] bg-[#070B13]">
        <span
          aria-hidden="true"
          className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(0,212,255,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.14)_1px,transparent_1px)] [background-size:24px_24px]"
        />
        <MotifArt
          motif={project.motif}
          animate
          className="absolute inset-0 h-full w-full p-3 text-cyan/85 transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 font-mono text-[8px] uppercase tracking-[0.18em] text-silver/70">
          Fig. {project.index}
        </span>
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 block h-1.5 w-1.5 rounded-full bg-cyan/80"
        />
      </span>

      <span className="mt-4 flex items-start justify-between gap-3">
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-cyan/80">
          {project.index}
        </span>
        <span className="max-w-[75%] text-right font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-silver">
          {project.category}
        </span>
      </span>

      <span className="mt-2 block font-display text-xl font-medium tracking-tight text-paper transition-colors group-hover:text-cyan">
        {project.title}
      </span>

      <span className="mt-2 line-clamp-2 block text-[13px] leading-relaxed text-silver">
        {project.summary}
      </span>

      <span className="mt-3 flex flex-wrap gap-1.5">
        {project.technologies.length > 0 ? (
          project.technologies.slice(0, 4).map((technology) => (
            <span key={technology} className="chip">
              {technology}
            </span>
          ))
        ) : (
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-silver/50">
            Stack — not listed
          </span>
        )}
      </span>

      <span className="mt-auto flex items-center justify-between border-t border-white/[0.07] pt-3 text-[9px]">
        <span className="font-mono uppercase tracking-[0.16em] text-silver transition-colors group-hover:text-cyan">
          Open project
        </span>
        <span
          aria-hidden="true"
          className="text-cyan transition-transform duration-300 group-hover:translate-x-0.5"
        >
          ↗
        </span>
      </span>
    </button>
  )
}
