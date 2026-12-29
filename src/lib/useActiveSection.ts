import { useEffect, useState } from 'react'

/** How far down the viewport a section must reach to count as the one being read. */
const READING_LINE = 0.4

function findActiveSection(ids: readonly string[]): string | null {
  const { scrollHeight, clientHeight } = document.documentElement
  const atEnd = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2
  // On tall screens the page ends before the last section reaches the reading line.
  if (atEnd) return ids.at(-1) ?? null

  const line = clientHeight * READING_LINE
  const active = ids.find((id) => {
    const rect = document.getElementById(id)?.getBoundingClientRect()
    return rect && rect.top <= line && rect.bottom > line
  })
  return active ?? null
}

/** Tracks which section is being read. `ids` must be in page order and a stable reference. */
export function useActiveSection(ids: readonly string[]): string | null {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setActiveId(findActiveSection(ids))
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return activeId
}
