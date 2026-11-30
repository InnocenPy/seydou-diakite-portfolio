import { portfolio } from '../../config/portfolio.config'

interface IntroOverlayProps {
  state: 'visible' | 'leaving' | 'gone'
}

/**
 * Short curtain while the 3D layer boots. Non-blocking: the accessible DOM
 * content is already painted underneath, and the overlay disappears on its own.
 */
export function IntroOverlay({ state }: IntroOverlayProps) {
  if (state === 'gone') return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[55] flex flex-col items-center justify-center overflow-hidden bg-midnight transition-opacity duration-700 ${
        state === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(0,212,255,0.12),transparent_55%)]" />
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(0,212,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.2)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_70%)]" />

      <div className="relative flex flex-col items-center px-6 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-cyan/40 bg-cyan/[0.05] font-mono text-sm tracking-[0.1em] text-cyan">
          {portfolio.monogram}
        </span>
        <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.32em] text-cyan">
          The digital architect
        </p>
        <p className="mt-3 font-display text-2xl font-medium tracking-tight text-paper sm:text-3xl">
          {portfolio.name}
        </p>
        <div className="mt-8 h-px w-44 overflow-hidden bg-white/10">
          <span className="intro-load block h-full w-full bg-cyan" />
        </div>
        <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.24em] text-silver">
          Initializing spatial interface
        </p>
      </div>
    </div>
  )
}
