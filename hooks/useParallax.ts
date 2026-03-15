'use client'

import { useEffect, useState, RefObject } from 'react'
import { useReducedMotion } from './useReducedMotion'

interface UseParallaxOptions {
  speed?: number
  disabled?: boolean
}

export function useParallax(ref: RefObject<HTMLElement | null>, options: UseParallaxOptions = {}) {
  const { speed = 0.3, disabled = false } = options
  const prefersReducedMotion = useReducedMotion()
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    if (disabled || prefersReducedMotion) return

    const handleScroll = () => {
      if (!ref.current) return

      const rect = ref.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const elementCenter = rect.top + rect.height / 2
      const distance = elementCenter - windowHeight / 2
      setOffset(distance * speed * -1)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed, disabled, prefersReducedMotion, ref])

  return {
    transform: `translateY(${offset}px)`,
  }
}
