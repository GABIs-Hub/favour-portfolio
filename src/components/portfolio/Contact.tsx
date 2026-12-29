import { PROFILE } from './data'

const LINK_CLASS =
  'inline-flex min-h-13 items-center justify-center border border-paper px-8 text-lg transition-colors'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-charcoal py-section text-paper">
      <div className="page-width">
        <h2
          id="contact-heading"
          className="font-display text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.92] font-light tracking-[-0.02em]"
        >
          Let’s build <em>together</em>
        </h2>
        <p className="mt-6 text-lg text-mist">Open to new projects, collaborations and conversations.</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a href={`mailto:${PROFILE.email}`} className={`${LINK_CLASS} bg-paper text-ink hover:border-gold hover:bg-gold`}>
            Send an email
          </a>
          <a
            href={PROFILE.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className={`${LINK_CLASS} hover:border-gold hover:text-gold`}
          >
            Connect on LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}
