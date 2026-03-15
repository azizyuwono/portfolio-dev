// components/home/hero.tsx
'use client';

import { motion, Variants } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ScrollIndicator } from '@/components/ui/scroll-indicator';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
      },
    },
  };

  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center px-4 md:px-8 pt-20 pb-32 md:pb-24 md:pt-0">
      <motion.div
        className="max-w-4xl text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Main Heading */}
        <motion.h1 variants={itemVariants} className="font-serif font-bold text-h1-mobile md:text-h1-tablet lg:text-h1-desktop text-text-primary leading-tight letter-spacing-tighter mb-6 md:mb-8">
          AZIZ AHMAD RIZQI YUWONO
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-body-lg-mobile md:text-body-lg-tablet lg:text-body-lg-desktop text-text-secondary mb-12"
        >
          Full-Stack Developer & Creative Technologist
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 mb-12 md:mb-16"
        >
          <Button variant="primary" href="#work">
            View My Work
          </Button>
          <Button variant="secondary" href="#contact">
            Get In Touch
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute bottom-8 md:bottom-12 z-0"
      >
        <ScrollIndicator />
      </motion.div>
    </section>
  );
}
