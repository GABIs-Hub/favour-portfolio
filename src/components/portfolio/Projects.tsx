import { PROJECTS } from './data'
import Section from './Section'

export default function Projects() {
  return (
    <Section id="projects" title="Selected projects" tone="stone">
      <ul>
        {PROJECTS.map(({ name, type, location, image }) => (
          <li key={name} className="border-t border-ink/25 py-8 last:border-b md:py-10">
            {image && (
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className="mb-6 h-auto w-full"
              />
            )}
            <div className="flex flex-col gap-x-8 gap-y-2 md:flex-row md:items-baseline md:justify-between">
              <h3 className="font-display text-quote font-light">{name}</h3>
              <p className="shrink-0 text-body">
                {type}, {location}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
