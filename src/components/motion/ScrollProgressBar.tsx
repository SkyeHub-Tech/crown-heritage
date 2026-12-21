"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export const ScrollProgressBar = (): ReactElement => {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
      }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-gold-dark via-gold to-gold-light shadow-[0_0_8px_rgba(201,162,39,0.55)]"
    />
  );
};
