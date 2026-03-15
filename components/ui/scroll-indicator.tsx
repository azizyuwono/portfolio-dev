// components/ui/scroll-indicator.tsx
'use client';

import { motion } from 'motion/react';

export function ScrollIndicator() {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="font-sans text-xs text-text-muted uppercase tracking-wider">
        Scroll to explore
      </p>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="w-6 h-10 border-2 border-text-muted rounded-full flex items-center justify-center p-0.5"
      >
        <div className="w-1 h-2 bg-text-muted rounded-full align-top self-start mt-1" />
      </motion.div>
    </div>
  );
}
