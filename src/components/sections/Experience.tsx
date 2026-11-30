import { portfolio } from '../../config/portfolio.config'
import { education, experience } from '../../data/experience'
import { setUI } from '../../state/uiStore'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative z-10 overflow-hidden py-24 md:py-36"
    >
      <div className="section-scrim" aria-hidden="true" />
      <div className="shell relative z-10">
        <div className="pointer-events-auto max-w-[680px] md:w-[56%]">
          <Reveal>
            <SectionHeading
              id="experience-title"
              index={portfolio.sections.experience.index}
              label={portfolio.sections.experience.label}
              title="From finance to software."
            >
              Software engineering since 2022, with earlier experience in
              accounting and public finance — a grounding that still shapes how I
              model data and reason about business rules.
            </SectionHeading>
          </Reveal>

          <ol className="mt-10 border-l border-white/10 pl-6">
            {experience.map((entry, index) => (
              <li
                key={entry.id}
                onMouseEnter={() => setUI({ hoveredExperience: entry.id })}
                onMouseLeave={() => setUI({ hoveredExperience: null })}
                className="group relative pb-8 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-1.5 block h-2 w-2 rounded-full ${
                    entry.current ? 'animate-pulse-dot bg-cyan' : 'bg-silver/50'
                  }`}
                />
                <Reveal delay={Math.min(index * 0.04, 0.2)}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="font-display text-lg font-medium tracking-tight text-paper transition-colors group-hover:text-cyan">
                      {entry.company}
                    </h3>
                    <span className="mono-label text-[9px]">{entry.period}</span>
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan/80">
                    {entry.role}
                  </p>
                  <p className="mt-2 max-w-md text-[13px] leading-relaxed text-silver">
                    {entry.description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-2 font-mono text-[8px] uppercase tracking-[0.16em] text-silver/70">
                    <span
                      aria-hidden="true"
                      className={`block h-1 w-1 rounded-full ${
                        entry.track === 'software' ? 'bg-cyan/70' : 'bg-silver/50'
                      }`}
                    />
                    {entry.track === 'software' ? 'Software engineering' : 'Finance & accounting'}
                    {entry.current ? ' · Current' : ''}
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-14">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="mono-label text-cyan">Education</span>
                <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
              </div>
            </Reveal>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {education.map((entry, index) => (
                <Reveal key={entry.id} delay={Math.min(index * 0.04, 0.2)}>
                  <div className="h-full rounded-lg border border-white/[0.07] bg-midnight/55 p-4 backdrop-blur-sm">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="font-display text-sm font-medium text-paper">
                        {entry.program}
                      </h4>
                      <span className="font-mono text-[8px] tracking-[0.12em] text-silver">
                        {entry.period}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-silver">
                      {entry.school}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
