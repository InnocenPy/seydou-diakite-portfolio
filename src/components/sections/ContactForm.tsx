import { useState, type FormEvent } from 'react'
import { portfolio } from '../../config/portfolio.config'

const fieldClass =
  'w-full rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-3 font-mono text-[11px] text-paper placeholder:text-silver/45 transition focus:border-cyan/50 focus:bg-white/[0.05] focus:outline-none'

export function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const subject = `Project enquiry${name ? ` — ${name}` : ''}`
    const body = `${message}\n\n— ${name}\n${email}`
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
    setNotice('Your email client should open with the message prepared.')
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 text-left">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mono-label text-[8px]">
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ada Lovelace"
            className={`mt-2 ${fieldClass}`}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mono-label text-[8px]">
            Your email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={120}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={`mt-2 ${fieldClass}`}
          />
        </div>
      </div>

      <div className="mt-3">
        <label htmlFor="contact-message" className="mono-label text-[8px]">
          The idea
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="A few lines about the product, the context and what success looks like."
          className={`mt-2 resize-none ${fieldClass}`}
        />
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[280px] text-[10px] leading-relaxed text-silver/70">
          {portfolio.contact.note}
        </p>
        <button type="submit" className="btn-primary shrink-0">
          Prepare email
          <span aria-hidden="true">↗</span>
        </button>
      </div>

      <p
        role="status"
        aria-live="polite"
        className="mt-3 min-h-[16px] font-mono text-[9px] uppercase tracking-[0.14em] text-cyan/80"
      >
        {notice}
      </p>
    </form>
  )
}
