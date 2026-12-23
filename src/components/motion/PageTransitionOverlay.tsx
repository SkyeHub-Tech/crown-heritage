"use client";

import type { ReactElement } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { BRAND, MOTION_EASE, TRANSITION_TIMINGS_SEC } from "@/lib/constants";
import { useTransitionStore } from "@/store/transition-store";

export const PageTransitionOverlay = (): ReactElement | null => {
  const phase = useTransitionStore((state) => state.phase);
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  const isVisible = phase === "overlay";

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          key="crowned-heritage-brand-overlay"
          role="status"
          aria-live="polite"
          aria-label="Loading page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: TRANSITION_TIMINGS_SEC.OVERLAY * 0.55,
            ease: MOTION_EASE,
          }}
          className="pointer-events-none fixed inset-0 z-[80] flex flex-col items-center justify-center bg-gradient-to-br from-royal-dark via-royal to-royal-deep px-6 text-center text-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -6 }}
            transition={{
              duration: TRANSITION_TIMINGS_SEC.OVERLAY * 0.85,
              ease: MOTION_EASE,
            }}
            className="flex flex-col items-center"
          >
            <Image
              src="/icons/crown-mark.svg"
              alt=""
              width={58}
              height={44}
              className="mb-3 drop-shadow-[0_4px_16px_rgba(201,162,39,0.45)]"
              priority
            />
            <p className="font-serif text-2xl font-medium tracking-tight text-white sm:text-3xl">
              {BRAND.NAME}
            </p>
            <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
              {BRAND.TAGLINE}
            </p>
            <p className="mt-2 font-serif text-sm italic text-lavender/90">
              {BRAND.TRANSITION_MOTTO}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};
