"use client";

import type { ReactElement } from "react";
import { motion, useReducedMotion } from "framer-motion";

import { MOTION_EASE } from "@/lib/constants";
import type { RevealSectionProps } from "@/types/components";

export const RevealSection = ({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealSectionProps): ReactElement => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === "up"
      ? { opacity: 0, y: 26, x: 0 }
      : direction === "left"
        ? { opacity: 0, x: -28, y: 0 }
        : direction === "right"
          ? { opacity: 0, x: 28, y: 0 }
          : { opacity: 0, x: 0, y: 0 };

  return (
    <motion.div
      initial={initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration: 0.58,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
