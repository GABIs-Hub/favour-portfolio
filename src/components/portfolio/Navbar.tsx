import { useActiveSection } from '../../lib/useActiveSection'
import { NAV_LINKS } from './data'

const SECTION_IDS = NAV_LINKS.map(({ id }) => id)

export default function Navbar() {
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <header className="sticky top-0 z-header border-b border-rule bg-paper">
      <div className="page-width flex flex-wrap items-center justify-between gap-x-4">
        <a
          href="#main"
          aria-label="Favour Ogabi, back to top"
          className="hidden min-h-11 items-center font-display text-2xl font-semibold tracking-wide sm:flex"
        >
          Favour Ogabi
        </a>
        <nav aria-label="Main" className="grow sm:grow-0">
          <ul className="flex flex-wrap justify-between gap-x-4 sm:gap-x-8">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={activeId === id ? 'location' : undefined}
                  className="flex min-h-14 items-center border-b-2 border-transparent pt-0.5 text-[0.9375rem] text-body transition-colors hover:text-bronze aria-[current]:border-bronze aria-[current]:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
