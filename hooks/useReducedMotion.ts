'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    let mounted = true
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    requestAnimationFrame(() => {
      if (mounted) {
        setPrefersReducedMotion(mediaQuery.matches)
      }
    })

    const handleChange = (e: MediaQueryListEvent) => {
      if (mounted) {
        setPrefersReducedMotion(e.matches)
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => {
      mounted = false
      mediaQuery.removeEventListener('change', handleChange)
    }
  }, [])

  return prefersReducedMotion
}
