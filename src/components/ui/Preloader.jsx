import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Preloader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem('yc-intro-seen');
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return undefined;
    }
    if (!visible) return undefined;

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('yc-intro-seen', '1');
      } catch {
        // ignore
      }
    }, 680);

    return () => window.clearTimeout(timer);
  }, [visible, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#06060a] text-[#f4f4f8]"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em]">
                Yogesh Choudhary
              </span>
            </div>
            <span className="font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#a1a1b5]">
              Arvexa — Digital Solutions
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
