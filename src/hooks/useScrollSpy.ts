import { useEffect, useRef, useState } from 'react'

export interface SectionProgress {
  activeId: string
  progress: Record<string, number>
}

export function useScrollSpy(sectionIds: string[]): SectionProgress {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '')
  const [progress, setProgress] = useState<Record<string, number>>({})
  const frame = useRef<number | null>(null)
  const idsKey = sectionIds.join(',')

  useEffect(() => {
    const ids = idsKey.split(',').filter(Boolean)
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const compute = () => {
      const viewportH = window.innerHeight
      let current = activeId
      let bestVisible = -Infinity
      const next: Record<string, number> = {}

      sections.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const visible = Math.min(rect.bottom, viewportH) - Math.max(rect.top, 0)
        const visibleRatio = Math.max(0, visible) / Math.min(rect.height, viewportH)
        const raw = ((viewportH - rect.top) / (rect.height + viewportH)) * 100
        next[el.id] = Math.min(100, Math.max(0, Math.round(raw)))
        if (visibleRatio > bestVisible) {
          bestVisible = visibleRatio
          current = el.id
        }
      })

      setProgress(next)
      setActiveId(current)
      frame.current = null
    }

    const onScroll = () => {
      if (frame.current === null) {
        frame.current = requestAnimationFrame(compute)
      }
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame.current) cancelAnimationFrame(frame.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idsKey])

  return { activeId, progress }
}
