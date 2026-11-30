import { portfolio } from '../../config/portfolio.config'
import { scrollToSection } from '../../three/controllers/scroll'
import { useUI } from '../../state/uiStore'

export function SectionRail() {
  const active = useUI((state) => state.activeSection)

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 lg:flex"
    >
      {portfolio.sectionOrder.map((id) => {
        const isActive = active === id
        const meta = portfolio.sections[id]
        return (
          <button
            key={id}
            type="button"
            onClick={() => scrollToSection(id)}
            aria-label={`Go to ${meta.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`font-mono text-[9px] uppercase tracking-[0.18em] transition-all duration-300 ${
                isActive
                  ? 'text-cyan opacity-100'
                  : 'text-silver opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            >
              {meta.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-px transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-cyan'
                  : 'w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
              }`}
            />
          </button>
        )
      })}
    </nav>
  )
}
