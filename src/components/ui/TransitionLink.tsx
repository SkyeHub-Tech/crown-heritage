"use client";

import type { MouseEvent, ReactElement } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";

import { TRANSITION_TIMINGS_MS } from "@/lib/constants";
import { useTransitionStore } from "@/store/transition-store";
import { useUiStore } from "@/store/ui-store";
import type { TransitionLinkProps } from "@/types/components";
import { isInternalNavigableHref, normalizePathname } from "@/utils/url-utils";

export const TransitionLink = ({
  href,
  children,
  className = "",
  onNavigateStart,
  onClick,
  ...rest
}: TransitionLinkProps): ReactElement => {
  const router = useRouter();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const phase = useTransitionStore((state) => state.phase);
  const startTransitionTo = useTransitionStore((state) => state.startTransitionTo);
  const setPhase = useTransitionStore((state) => state.setPhase);
  const completeTransition = useTransitionStore(
    (state) => state.completeTransition,
  );
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (onClick) {
      onClick(event);
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === "_blank"
    ) {
      return;
    }

    if (!isInternalNavigableHref(href)) {
      return;
    }

    const destinationPathname = normalizePathname(href);
    const currentPathname = normalizePathname(pathname ?? "/");

    closeMobileMenu();
    if (onNavigateStart) {
      onNavigateStart();
    }

    if (destinationPathname === currentPathname) {
      return;
    }

    if (prefersReducedMotion) {
      return;
    }

    event.preventDefault();

    if (phase !== "idle") {
      return;
    }

    startTransitionTo(href);

    window.setTimeout(() => {
      setPhase("overlay");
      router.push(href);

      window.setTimeout(() => {
        setPhase("entering");

        window.setTimeout(() => {
          completeTransition();
        }, TRANSITION_TIMINGS_MS.ENTER);
      }, TRANSITION_TIMINGS_MS.OVERLAY);
    }, TRANSITION_TIMINGS_MS.EXIT);
  };

  return (
    <Link href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
};
