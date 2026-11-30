import { portfolio } from '../../config/portfolio.config'
import { projects } from '../../config/projects.config'
import { useUI } from '../../state/uiStore'
import { ProjectCard } from '../ui/ProjectCard'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Work() {
  const webgl = useUI((state) => state.webgl)
  const sceneReady = useUI((state) => state.sceneReady)

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative z-10 overflow-hidden py-24 md:py-36"
    >
      <div className="section-scrim" aria-hidden="true" />
      <div className="shell relative z-10">
        <div className="pointer-events-auto max-w-[640px] md:w-[52%]">
          <Reveal>
            <SectionHeading
              id="work-title"
              index={portfolio.sections.work.index}
              label={portfolio.sections.work.label}
              title="Structures of work."
            >
              Six professional projects — from enterprise audit platforms to a
              local-service mobile app. Hover a structure in the gallery, or
              open its record.
            </SectionHeading>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={Math.min(index * 0.04, 0.2)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/[0.07] bg-midnight/60 px-4 py-3 backdrop-blur-sm">
              <span className="mono-label text-[8px]">
                {String(projects.length).padStart(2, '0')} records · generated from data
              </span>
              <span className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-cyan/80">
                <span
                  aria-hidden="true"
                  className={`block h-1.5 w-1.5 rounded-full bg-cyan ${
                    webgl ? 'animate-pulse-dot' : ''
                  }`}
                />
                {!webgl
                  ? 'Static gallery mode'
                  : sceneReady
                    ? '3D gallery online'
                    : '3D gallery initializing'}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
