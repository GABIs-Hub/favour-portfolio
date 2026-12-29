import { CERTIFICATIONS } from './data'
import Section from './Section'

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications and achievements" tone="stone">
      <ul>
        {CERTIFICATIONS.map(({ name, org }) => (
          <li
            key={name}
            className="flex flex-col gap-x-8 gap-y-1 border-t border-ink/25 py-6 last:border-b md:flex-row md:items-baseline md:justify-between"
          >
            <h3 className="font-display text-title font-medium">{name}</h3>
            <p className="text-body">{org}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
