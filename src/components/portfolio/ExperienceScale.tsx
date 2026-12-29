import { toMonthIndex } from '../../lib/yearMonth'
import type { ExperienceItem } from './data'

/**
 * Every role drawn to scale on one time axis, from the first year of work to the build date.
 * Hidden from assistive technology because the list beside it states the same dates in text.
 */
export default function ExperienceScale({ items }: { items: readonly ExperienceItem[] }) {
  const now = toMonthIndex(__BUILD_MONTH__) + 1
  const firstYear = Math.floor(Math.min(...items.map(({ start }) => toMonthIndex(start))) / 12)
  const axisStart = firstYear * 12
  const position = (month: number) => `${(((month - axisStart) / (now - axisStart)) * 100).toFixed(3)}%`
  const years = Array.from({ length: Math.ceil((now - axisStart) / 12) }, (_, i) => firstYear + i)

  return (
    <svg aria-hidden="true" className="h-16 w-full overflow-visible" fontSize="14">
      <line x1="0" x2="100%" y1="22" y2="22" className="stroke-rule" />
      {items.map(({ start, end }) => (
        <line
          key={start}
          x1={position(toMonthIndex(start))}
          x2={position(end ? toMonthIndex(end) + 1 : now)}
          y1="14"
          y2="14"
          strokeWidth="16"
          className="stroke-gold"
        />
      ))}
      {years.map((year, i) => {
        const x = position(year * 12)
        // Label every third year, and drop one that would run past the right-hand edge.
        const labelled = i % 3 === 0 && now - year * 12 >= 12
        return (
          <g key={year}>
            <line x1={x} x2={x} y1="22" y2={labelled ? 34 : 28} className="stroke-bronze" />
            {labelled && (
              <text x={x} y="52" className="fill-quiet">
                {year}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
