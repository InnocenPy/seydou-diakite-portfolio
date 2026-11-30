import { useState } from 'react'
import { portfolio } from '../../config/portfolio.config'
import { playBlip } from '../../services/audio'
import { publicUrl } from '../../utils/assets'
import { ContactForm } from './ContactForm'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  const [notice, setNotice] = useState('')
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopied(true)
      setNotice('Email copied to clipboard.')
      playBlip(880, 0.07, 0.03)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setNotice(`Copy unavailable — ${portfolio.email}`)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative z-10 flex min-h-[100svh] items-center overflow-hidden py-28 md:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,11,18,0.94)_0%,rgba(8,11,18,0.82)_40%,rgba(8,11,18,0.35)_72%,transparent_100%)]"
      />

      <div className="shell relative z-10">
        <div className="pointer-events-auto mx-auto max-w-2xl text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-cyan/40" aria-hidden="true" />
              <span className="mono-label text-cyan">
                {portfolio.sections.contact.index} — {portfolio.sections.contact.label}
              </span>
              <span className="h-px w-10 bg-cyan/40" aria-hidden="true" />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h2
              id="contact-title"
              className="mt-7 font-display text-[clamp(2.2rem,5.4vw,4.2rem)] font-medium leading-[1.03] tracking-[-0.035em] text-paper"
            >
              Have an idea?
              <br />
              <span className="text-silver">Let&apos;s build something </span>
              <span className="text-cyan">meaningful.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-silver">
              Tell me about the product, the constraint or the problem. I will
              reply with a clear next step — no sales funnel.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${portfolio.email}`}
                className="group inline-flex items-center gap-3 rounded-full border border-cyan/40 bg-cyan/[0.06] px-6 py-3.5 transition hover:bg-cyan hover:text-midnight"
                aria-label={`Email ${portfolio.name} at ${portfolio.email}`}
              >
                <span className="font-mono text-[11px] tracking-[0.06em]">
                  {portfolio.email}
                </span>
                <span aria-hidden="true" className="text-sm transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
              <button
                type="button"
                onClick={() => void copyEmail()}
                className="btn-ghost"
                aria-live="polite"
              >
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a
                href={publicUrl(portfolio.cv.href)}
                download={portfolio.cv.fileName}
                className="btn-ghost inline-flex items-center gap-2"
              >
                <span aria-hidden="true">↓</span>
                Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver">
              <a
                href={`tel:${portfolio.phoneHref}`}
                className="transition hover:text-cyan"
              >
                {portfolio.phone}
              </a>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span>{portfolio.location}</span>
              <span className="h-3 w-px bg-white/15" aria-hidden="true" />
              <span>FR · EN · Bamana</span>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2" aria-label="Social links">
              {portfolio.socials.map((social) =>
                social.href ? (
                  <a
                    key={social.id}
                    href={social.href}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver transition hover:border-cyan/50 hover:text-cyan"
                  >
                    {social.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <button
                    key={social.id}
                    type="button"
                    onClick={() => setNotice(`${social.label} — ${social.hint}.`)}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-silver transition hover:border-cyan/50 hover:text-cyan"
                    title={social.hint}
                  >
                    {social.label}
                    <span aria-hidden="true" className="text-[8px] text-silver/60">
                      pending
                    </span>
                  </button>
                ),
              )}
            </div>
          </Reveal>

          <p
            role="status"
            aria-live="polite"
            className="mt-4 min-h-[16px] font-mono text-[9px] uppercase tracking-[0.14em] text-cyan/80"
          >
            {notice}
          </p>

          <Reveal delay={0.3}>
            <div className="mx-auto mt-8 max-w-xl border-t border-white/10 pt-2">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
