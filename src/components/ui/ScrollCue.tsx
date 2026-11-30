export function ScrollCue() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-3">
      <span className="mono-label no-select text-[9px] text-silver/80">
        Scroll to explore
      </span>
      <span className="relative block h-12 w-px overflow-hidden bg-white/10" aria-hidden="true">
        <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-cyan" />
      </span>
    </div>
  )
}
