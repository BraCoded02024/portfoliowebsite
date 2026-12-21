import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { SECTION_HASHES, SECTION_LABELS, LEGACY_HASHES, sectionHref } from '../data/sections'

function readInitialIndex(sectionCount) {
  if (typeof window === 'undefined') return 0
  const hash = window.location.hash.replace(/^#/, '').toLowerCase()
  if (!hash) return 0
  const fromHash = SECTION_HASHES.indexOf(hash)
  const index = fromHash >= 0 ? fromHash : (LEGACY_HASHES[hash] ?? 0)
  return index < sectionCount ? index : 0
}

const SectionNavContext = createContext(null)

export function SectionNavProvider({ children, sectionCount = SECTION_LABELS.length }) {
  const [initialIndex] = useState(() => readInitialIndex(sectionCount))
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const [direction, setDirection] = useState(1)
  const locked = useRef(false)
  const activeRef = useRef(initialIndex)
  const lockTimer = useRef(null)

  const releaseLock = useCallback(() => {
    if (lockTimer.current) clearTimeout(lockTimer.current)
    // Short lock so swipe / nav taps feel responsive on mobile
    lockTimer.current = setTimeout(() => {
      locked.current = false
      lockTimer.current = null
    }, 420)
  }, [])

  const goTo = useCallback(
    (index) => {
      if (locked.current) return
      if (index < 0 || index >= sectionCount) return
      if (index === activeRef.current) return

      setDirection(index > activeRef.current ? 1 : -1)
      activeRef.current = index
      locked.current = true
      releaseLock()
      setActiveIndex(index)
      // Keep the address bar shareable (/#research) without adding history entries.
      try {
        window.history.replaceState(null, '', index === 0 ? window.location.pathname : sectionHref(index))
      } catch {
        /* ignore */
      }
    },
    [sectionCount, releaseLock],
  )

  // Follow manual hash changes (e.g. clicking /#software while already on the page).
  useEffect(() => {
    const onHashChange = () => goTo(readInitialIndex(sectionCount))
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [goTo, sectionCount])

  const next = useCallback(() => goTo(activeRef.current + 1), [goTo])
  const prev = useCallback(() => goTo(activeRef.current - 1), [goTo])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
      if (lockTimer.current) clearTimeout(lockTimer.current)
    }
  }, [])

  const value = useMemo(
    () => ({
      activeIndex,
      direction,
      sectionCount,
      goTo,
      next,
      prev,
      labels: SECTION_LABELS,
    }),
    [activeIndex, direction, sectionCount, goTo, next, prev],
  )

  return <SectionNavContext.Provider value={value}>{children}</SectionNavContext.Provider>
}

export function useSectionNav() {
  const ctx = useContext(SectionNavContext)
  if (!ctx) throw new Error('useSectionNav must be used within SectionNavProvider')
  return ctx
}

/** Returns null on standalone pages (e.g. the research case study) that have no flip-book. */
export function useOptionalSectionNav() {
  return useContext(SectionNavContext)
}
