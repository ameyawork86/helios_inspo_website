"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Re-mounts on every navigation. With PageTransition's white sheet fading off above it,
 * the new page rises into place (the second half of the cuberto-style transition).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
