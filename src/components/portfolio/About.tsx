import { FACTS } from './data'
import Section from './Section'

export default function About() {
  return (
    <Section id="about" title="About" tone="charcoal">
      <blockquote className="max-w-[34ch] font-display text-quote font-light italic">
        “My objective is simple — to be the best at what I do, while making the world a better place for humanity to
        live in.”
      </blockquote>

      <div className="mt-10 max-w-[65ch] space-y-5 text-lg leading-relaxed text-mist">
        <p>
          Favour Ogabi is a Lagos-based architect with nearly a decade of experience spanning formative internships to
          full professional practice. Currently at Advanced Engineering Consultants, he brings meticulous attention to
          detail, collaborative energy, and an unwavering commitment to quality without compromise.
        </p>
        <p>
          A Covenant University graduate in Architecture, Favour believes that great architecture is not simply built —
          it is <em>felt</em>.
        </p>
      </div>

      <dl className="mt-12 border-b border-rule-dark">
        {FACTS.map(({ label, value }) => (
          <div key={label} className="grid gap-x-8 gap-y-1 border-t border-rule-dark py-4 sm:grid-cols-[14rem_1fr]">
            <dt className="text-mist">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
