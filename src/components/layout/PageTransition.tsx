"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";

// The very first page load is not animated (the splash screen covers it);
// every page change after that fades in softly.
let firstLoad = true;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const animate = !firstLoad && !reduce;

  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
