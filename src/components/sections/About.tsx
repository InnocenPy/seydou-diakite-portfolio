import { portfolio } from '../../config/portfolio.config'
import { publicUrl } from '../../utils/assets'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative z-10 overflow-hidden py-24 md:py-36"
    >
      <div className="section-scrim" aria-hidden="true" />
      <div className="shell relative z-10">
        <div className="pointer-events-auto max-w-2xl">
          <Reveal>
            <SectionHeading
              id="about-title"
              index={portfolio.sections.about.index}
              label={portfolio.sections.about.label}
              title="Engineering with intent."
            />
          </Reveal>

          <div className="mt-8 space-y-4">
            {portfolio.description.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.04}>
                <p
                  className={
                    index === 0
                      ? 'max-w-xl font-display text-lg leading-relaxed text-paper/90 sm:text-xl'
                      : 'max-w-xl text-[15px] leading-relaxed text-silver'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {portfolio.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="border-l border-cyan/35 pl-4"
                >
                  <dt className="mono-label text-[8px]">{fact.label}</dt>
                  <dd className="mt-1.5 font-mono text-[11px] leading-snug text-paper">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="mt-10">
            <a
              href={publicUrl(portfolio.cv.href)}
              download={portfolio.cv.fileName}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver transition hover:border-cyan/50 hover:text-cyan"
            >
              <span aria-hidden="true" className="text-cyan">
                ↓
              </span>
              {portfolio.cv.label}
              <span className="text-silver/60">· {portfolio.cv.meta}</span>
            </a>
          </Reveal>

          <div className="mt-14">
            <Reveal>
              <p className="mono-label text-cyan">Approach</p>
            </Reveal>
            <div className="mt-5 grid gap-px overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3">
              {portfolio.approach.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.05}>
                  <article className="h-full bg-midnight/85 p-5 backdrop-blur-sm">
                    <span className="font-mono text-[9px] tracking-[0.18em] text-cyan/70">
                      {item.index}
                    </span>
                    <h3 className="mt-3 font-display text-base font-medium tracking-tight text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-silver">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-12">
            <blockquote className="border-l border-cyan/40 pl-6">
              <p className="font-display text-xl leading-snug text-paper sm:text-2xl">
                “{portfolio.philosophy}”
              </p>
              <footer className="mono-label mt-3 text-[9px]">
                — {portfolio.name}
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
