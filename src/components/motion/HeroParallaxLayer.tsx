"use client";

import { useRef, type ReactElement } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { HERO_PARALLAX } from "@/lib/constants";
import type { HeroParallaxLayerProps } from "@/types/components";

/**
 * Scroll-linked hero layer. Tracks its own position from "top of viewport"
 * until it has scrolled out, so it can be dropped into server-rendered heroes.
 */
export const HeroParallaxLayer = ({
  children,
  className = "",
  mode,
}: HeroParallaxLayerProps): ReactElement => {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: mode === "inline" ? ["start end", "end start"] : ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", HERO_PARALLAX.BACKGROUND_SHIFT]);
  const backgroundScale = useTransform(
    scrollYProgress,
    [0, 1],
    [HERO_PARALLAX.BACKGROUND_SCALE_START, HERO_PARALLAX.BACKGROUND_SCALE_END],
  );
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -HERO_PARALLAX.CONTENT_SHIFT_PX]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, HERO_PARALLAX.CONTENT_FADE_END]);
  const inlineY = useTransform(
    scrollYProgress,
    [0, 1],
    [-HERO_PARALLAX.INLINE_IMAGE_SHIFT_PX, HERO_PARALLAX.INLINE_IMAGE_SHIFT_PX],
  );

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  const style =
    mode === "background"
      ? { y: backgroundY, scale: backgroundScale }
      : mode === "content"
        ? { y: contentY, opacity: contentOpacity }
        : { y: inlineY };

  return (
    <motion.div ref={ref} style={style} className={`will-change-transform ${className}`.trim()}>
      {children}
    </motion.div>
  );
};
