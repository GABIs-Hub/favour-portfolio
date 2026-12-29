import type { YearMonth } from '../components/portfolio/data'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Months since year 0, so two dates can be subtracted. */
export function toMonthIndex(value: YearMonth): number {
  const [year, month] = value.split('-').map(Number)
  return year * 12 + (month - 1)
}

/** `2017-05` becomes `May 2017`. */
export function formatYearMonth(value: YearMonth): string {
  const index = toMonthIndex(value)
  return `${MONTHS[index % 12]} ${Math.floor(index / 12)}`
}
