import { portfolio } from '../../config/portfolio.config'
import { scrollToSection } from '../../three/controllers/scroll'
import { publicUrl } from '../../utils/assets'

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] bg-midnight/70 backdrop-blur-sm">
      <div className="shell flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan/30 font-mono text-[10px] text-cyan">
              {portfolio.monogram}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper">
                {portfolio.name}
              </p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-silver">
                {portfolio.roleLong}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-xs leading-relaxed text-silver">
            An original portfolio built from scratch with React, Three.js and
            procedural geometry. No reference assets were reused.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-silver">
            {portfolio.copyright}
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-silver">
            {portfolio.location}
          </p>
          <a
            href={publicUrl(portfolio.cv.href)}
            download={portfolio.cv.fileName}
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver transition hover:text-cyan"
          >
            Download CV
            <span
              aria-hidden="true"
              className="transition-transform group-hover:translate-y-0.5"
            >
              ↓
            </span>
          </a>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="group inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver transition hover:text-cyan"
          >
            Back to top
            <span
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5"
            >
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}
