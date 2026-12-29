import type { ReactNode } from 'react'

const TONES = {
  paper: 'bg-paper',
  stone: 'bg-stone',
  charcoal: 'bg-charcoal text-paper',
} as const

interface SectionProps {
  id: string
  title: string
  tone?: keyof typeof TONES
  children: ReactNode
}

/** Page section with its heading beside the content on wide screens and above it on narrow ones. */
export default function Section({ id, title, tone = 'paper', children }: SectionProps) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={`py-section ${TONES[tone]}`}>
      <div className="page-width grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_2fr]">
        <h2 id={headingId} className="font-display text-heading font-light">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
