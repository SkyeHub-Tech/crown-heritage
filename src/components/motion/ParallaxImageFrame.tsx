"use client";

import { useRef, type ReactElement } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import type { ParallaxImageFrameProps } from "@/types/components";

export const ParallaxImageFrame = ({
  src,
  alt,
  aspectClassName = "aspect-[16/10]",
  priority = false,
  parallaxOffset = 18,
  className = "",
}: ParallaxImageFrameProps): ReactElement => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const translateY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [-parallaxOffset, parallaxOffset],
  );

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden rounded-2xl border border-lavender-border/70 bg-lavender shadow-card ${aspectClassName} ${className}`.trim()}
    >
      <motion.div
        style={{ y: translateY }}
        className="relative -inset-y-5 h-[calc(100%+2.5rem)] w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </motion.div>
    </div>
  );
};
