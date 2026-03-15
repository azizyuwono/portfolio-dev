// components/home/about-teaser.tsx
'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

export function AboutTeaser() {
  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-bg-secondary">
      <div className="max-w-container mx-auto">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          viewport={{ once: true, margin: '-100px' }}
        >
          <blockquote className="mb-8 md:mb-12">
            <p className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-medium italic text-text-primary leading-tight">
              &quot;I craft thoughtful digital experiences that blend technology, design, and human-centered thinking to solve real problems.&quot;
            </p>
          </blockquote>

          <Link
            href="/about"
            className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200 inline-block"
          >
            Read My Story →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
