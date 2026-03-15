/* eslint-disable @next/next/no-img-element */
'use client'

import { motion } from 'motion/react'

interface ContentSection {
  title: string
  content: string
  imageUrl?: string
}

interface SectionsProps {
  sections: ContentSection[]
}

export function CaseStudySections({ sections }: SectionsProps) {
  return (
    <div className="space-y-16 md:space-y-24">
      {sections.map((section, index) => (
        <motion.section
          key={section.title}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Text (left on even, right on odd) */}
          <div className={index % 2 === 1 ? 'md:order-2' : ''}>
            <h2 className="font-serif text-h2-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-4 md:mb-6">
              {section.title}
            </h2>
            <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary leading-relaxed">
              {section.content}
            </p>
          </div>

          {/* Image (right on even, left on odd) */}
          {section.imageUrl && (
            <div className={index % 2 === 1 ? 'md:order-1' : ''}>
              <img
                src={section.imageUrl}
                alt={section.title}
                className="w-full h-auto rounded-sm"
              />
            </div>
          )}
        </motion.section>
      ))}
    </div>
  )
}
