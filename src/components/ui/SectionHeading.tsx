import type { ReactNode } from 'react'

interface SectionHeadingProps {
  index: string
  label: string
  title: string
  id?: string
  children?: ReactNode
}

export function SectionHeading({
  index,
  label,
  title,
  id,
  children,
}: SectionHeadingProps) {
  return (
    <header className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="mono-label text-cyan">{index}</span>
        <span className="h-px w-8 bg-cyan/40" aria-hidden="true" />
        <span className="mono-label">{label}</span>
      </div>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(2.1rem,4.6vw,3.7rem)] font-medium leading-[1.02] tracking-[-0.03em] text-paper"
      >
        {title}
      </h2>
      {children ? (
        <div className="mt-5 max-w-xl text-[15px] leading-relaxed text-silver">
          {children}
        </div>
      ) : null}
    </header>
  )
}
