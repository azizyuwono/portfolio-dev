'use client'

import { useRef } from 'react'

import { motion } from 'motion/react'
import { useParallax } from '@/hooks/useParallax'

interface CaseStudyHeroProps {
  title: string
  subtitle?: string
  imageUrl?: string
}

export function CaseStudyHero({ title, subtitle, imageUrl }: CaseStudyHeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const parallaxStyle = useParallax(sectionRef, { speed: 0.3 })

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-bg-secondary"
    >
      {/* Background Image */}
      {imageUrl && (
        <motion.img
          src={imageUrl}
          alt={title}
          style={parallaxStyle}
          className="absolute inset-0 w-full h-full object-cover scale-110"
        />
      )}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

      {/* Content */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-4 md:px-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      >
        <h1 className="font-serif text-h1-mobile md:text-h1-tablet lg:text-h1-desktop font-bold text-white text-center leading-tight letter-spacing-tighter">
          {title}
        </h1>
        {subtitle && (
          <p className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-white/90 mt-4 max-w-2xl text-center">
            {subtitle}
          </p>
        )}
      </motion.div>
    </section>
  )
}
