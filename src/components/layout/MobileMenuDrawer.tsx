"use client";

import { useEffect, type ReactElement } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

import { CrownedHeritageLogo } from "@/components/ui/CrownedHeritageLogo";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { BRAND, MOTION_EASE, PRIMARY_NAV_ITEMS } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { useUiStore } from "@/store/ui-store";
import { normalizePathname } from "@/utils/url-utils";

export const MobileMenuDrawer = (): ReactElement => {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return (): void => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  const currentPath = normalizePathname(pathname ?? "/");

  return (
    <AnimatePresence>
      {isMobileMenuOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-[65] lg:hidden"
        >
          <motion.button
            type="button"
            aria-label="Close navigation overlay"
            onClick={closeMobileMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
            className="fixed inset-0 h-full w-full bg-plum/70"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.34, ease: MOTION_EASE }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b-2 border-gold bg-white px-6 py-4 text-royal">
              <CrownedHeritageLogo variant="dark" compact />
              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-royal/30 text-royal transition-colors hover:border-royal hover:bg-lavender"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Primary" className="flex-1 overflow-y-auto px-6 py-6">
              <ul className="divide-y divide-lavender-border">
                {PRIMARY_NAV_ITEMS.map((item) => {
                  const isActive = normalizePathname(item.href) === currentPath;
                  return (
                    <li key={item.href}>
                      <TransitionLink
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        className={`group flex items-center justify-between py-4 font-serif text-[22px] font-medium transition-colors ${
                          isActive
                            ? "text-plum"
                            : "text-royal hover:text-plum"
                        }`}
                      >
                        <span className="relative">
                          {item.label}
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-all duration-300 ${
                              isActive ? "w-full" : "w-0 group-hover:w-full"
                            }`}
                          />
                        </span>
                        {isActive ? (
                          <span className="h-2 w-2 rounded-full bg-gold" />
                        ) : null}
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7">
                <HeritageLinkButton
                  href={ROUTES.CONTACT}
                  variant="gold"
                  className="w-full"
                >
                  Get in touch
                </HeritageLinkButton>
              </div>
            </nav>

            <div className="border-t border-lavender-border bg-lavender px-6 py-4">
              <p className="text-[13px] leading-5 text-royal">
                {BRAND.OFSTED_NOTICE}
              </p>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
};
