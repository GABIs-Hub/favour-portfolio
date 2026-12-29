import { SKILLS, SOFTWARE_SKILLS } from './data'
import Section from './Section'

export default function Skills() {
  return (
    <Section id="skills" title="Skills and strengths">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="font-display text-title font-medium">Software proficiency</h3>
          <ul className="mt-5">
            {SOFTWARE_SKILLS.map(({ name, percentage }) => (
              <li key={name} className="flex justify-between py-2">
                <span>{name}</span>
                <span className="text-quiet tabular-nums">{percentage}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-title font-medium">Professional strengths</h3>
          <ul className="mt-5">
            {SKILLS.map((skill) => (
              <li key={skill} className="py-2">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
