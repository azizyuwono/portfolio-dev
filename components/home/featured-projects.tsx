// components/home/featured-projects.tsx
'use client';

import Link from 'next/link';
import { motion, Variants } from 'motion/react';
import { projects } from '@/lib/projects';

export function FeaturedProjects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section id="work" className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-container mx-auto">
        <h2 className="font-serif font-semibold text-h2-mobile md:text-h2-tablet lg:text-h2-desktop text-text-primary mb-12 md:mb-16">
          Featured Work
        </h2>

        <motion.div
          className="space-y-8 md:space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {projects.slice(0, 4).map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="border-b border-border-light pb-8 md:pb-12 last:border-b-0"
            >
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-8 group">
                {/* Project Number */}
                <span className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-light text-text-muted flex-shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Project Info */}
                <div className="flex-1 min-w-0 w-full">
                  <Link href={project.link || `/work/${project.slug}`} className="block">
                    <h3 className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors duration-200 truncate whitespace-normal">
                      {project.title}
                    </h3>
                  </Link>

                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4 text-text-secondary font-sans text-sm">
                    <span>{project.role}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{project.year}</span>
                  </div>

                  <p className="font-sans text-body-mobile md:text-body-tablet lg:text-body-desktop text-text-secondary mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <Link
                    href={project.link || `/work/${project.slug}`}
                    className="font-sans text-sm font-medium text-text-primary hover:text-accent transition-colors duration-200 inline-block"
                  >
                    View Project →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-border-light"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Link
            href="/work"
            className="font-serif text-h3-mobile md:text-h2-tablet lg:text-h2-desktop font-semibold text-text-primary hover:text-accent transition-colors duration-200"
          >
            View All Work →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
