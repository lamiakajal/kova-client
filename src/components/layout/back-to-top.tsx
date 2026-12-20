'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useState } from 'react';

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => setVisible(value > 600));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.18 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed right-4 bottom-20 z-40 inline-flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-[0_4px_16px_rgb(0_0_0/0.08)] transition-colors hover:bg-subtle sm:right-6 sm:bottom-24 print:hidden"
        >
          <ArrowUp className="size-[18px]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
