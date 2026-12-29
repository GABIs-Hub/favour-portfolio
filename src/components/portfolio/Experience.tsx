import { formatYearMonth } from '../../lib/yearMonth'
import { EXPERIENCE, type ExperienceItem } from './data'
import ExperienceScale from './ExperienceScale'
import Section from './Section'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ExperienceScale items={EXPERIENCE} />

      <ol className="mt-10">
        {EXPERIENCE.map((item) => (
          <li
            key={item.start}
            className="grid gap-x-8 gap-y-1 border-t border-rule py-6 last:border-b sm:grid-cols-[14rem_1fr]"
          >
            <p className="text-quiet sm:pt-1.5">
              <Period item={item} />
            </p>
            <div>
              <h3 className="font-display text-title font-medium">{item.role}</h3>
              <p className="mt-1 text-body">
                {item.company}, {item.location}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Period({ item: { start, end } }: { item: ExperienceItem }) {
  const from = <time dateTime={start}>{formatYearMonth(start)}</time>
  if (end === start) return from
  return (
    <>
      {from} – {end ? <time dateTime={end}>{formatYearMonth(end)}</time> : 'Present'}
    </>
  )
}
