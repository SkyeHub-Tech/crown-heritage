"use client";

import { useEffect, useRef, type ReactElement, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";

import { MOTION_EASE, TRANSITION_TIMINGS_SEC } from "@/lib/constants";
import { useTransitionStore } from "@/store/transition-store";
import { useUiStore } from "@/store/ui-store";

interface PageTransitionShellProps {
  readonly children: ReactNode;
}

export const PageTransitionShell = ({
  children,
}: PageTransitionShellProps): ReactElement => {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const phase = useTransitionStore((state) => state.phase);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);
  const previousPathnameRef = useRef<string | null>(pathname);

  useEffect(() => {
    closeMobileMenu();

    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      if (typeof window !== "undefined" && !window.location.hash) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  }, [pathname, closeMobileMenu]);

  if (prefersReducedMotion) {
    return <div>{children}</div>;
  }

  const isExiting = phase === "exiting" || phase === "overlay";

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 16 }}
      animate={
        isExiting
          ? {
              opacity: 0,
              y: -12,
              transition: {
                duration: TRANSITION_TIMINGS_SEC.EXIT,
                ease: MOTION_EASE,
              },
            }
          : {
              opacity: 1,
              y: 0,
              transition: {
                duration: TRANSITION_TIMINGS_SEC.ENTER,
                ease: MOTION_EASE,
              },
            }
      }
      className="will-change-[opacity,transform]"
    >
      {children}
    </motion.div>
  );
};
