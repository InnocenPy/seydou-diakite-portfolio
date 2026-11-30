import { portfolio } from '../../config/portfolio.config'
import { skillCategories } from '../../data/skills'
import { setUI } from '../../state/uiStore'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="relative z-10 overflow-hidden py-24 md:py-36"
    >
      <div className="section-scrim" aria-hidden="true" />
      <div className="shell relative z-10">
        <div className="pointer-events-auto max-w-[660px] md:w-[55%]">
          <Reveal>
            <SectionHeading
              id="stack-title"
              index={portfolio.sections.stack.index}
              label={portfolio.sections.stack.label}
              title="A connected toolkit."
            >
              Six families of tools, used together across the full development
              lifecycle. No invented proficiency levels — only the technologies
              themselves.
            </SectionHeading>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {skillCategories.map((category, index) => (
              <Reveal key={category.id} delay={Math.min(index * 0.04, 0.2)}>
                <article
                  onMouseEnter={() => setUI({ hoveredSkill: category.id })}
                  onMouseLeave={() => setUI({ hoveredSkill: null })}
                  className="glass-card h-full p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] tracking-[0.18em] text-cyan/80">
                      {category.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="block h-1 w-1 rounded-full bg-cyan/50"
                    />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-medium tracking-tight text-paper">
                    {category.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-silver">
                    {category.blurb}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6">
            <p className="mono-label text-[8px] text-silver/70">
              Hover a family to highlight its cluster in the background.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
