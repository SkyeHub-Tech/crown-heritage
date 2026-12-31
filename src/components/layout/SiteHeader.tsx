"use client";

import type { ReactElement } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { CrownedHeritageLogo } from "@/components/ui/CrownedHeritageLogo";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { BRAND, PRIMARY_NAV_ITEMS } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { useUiStore } from "@/store/ui-store";
import { normalizePathname } from "@/utils/url-utils";

const MobileMenuDrawer = dynamic(
  () =>
    import("@/components/layout/MobileMenuDrawer").then(
      (mod) => mod.MobileMenuDrawer,
    ),
  { ssr: false },
);

export const SiteHeader = (): ReactElement => {
  const pathname = usePathname();
  const isMobileMenuOpen = useUiStore((state) => state.isMobileMenuOpen);
  const openMobileMenu = useUiStore((state) => state.openMobileMenu);

  const currentPath = normalizePathname(pathname ?? "/");
  const isActivePath = (href: string): boolean => {
    const target = normalizePathname(href);
    return target === "/" ? currentPath === "/" : currentPath.startsWith(target);
  };

  return (
    <>
      <div className="bg-plum px-5 py-2.5 text-center text-[13px] leading-5 text-white">
        <span className="hidden sm:inline">{BRAND.OFSTED_TOP_BAR}</span>
        <span className="sm:hidden">
          Applying for Ofsted registration · not yet accepting placements
        </span>
      </div>

      <header className="sticky top-0 z-50 border-b-2 border-gold bg-white text-royal shadow-xs">
        <div className="mx-auto flex h-[72px] max-w-container items-center justify-between px-5 sm:px-8 lg:h-[86px]">
          <TransitionLink
            href={ROUTES.HOME}
            aria-label="Crowned Heritage — Home"
            className="group rounded-lg py-1"
          >
            <CrownedHeritageLogo variant="dark" />
          </TransitionLink>

          <div className="hidden items-center gap-9 lg:flex">
            <nav aria-label="Primary Navigation" className="flex items-center gap-9">
              {PRIMARY_NAV_ITEMS.map((item) => {
                const isActive = isActivePath(item.href);
                return (
                  <TransitionLink
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className="group relative py-2 text-[15px] font-semibold leading-none text-royal transition-colors hover:text-plum"
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 -bottom-[3px] h-0.5 origin-left bg-gold transition-transform duration-300 ease-out ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </TransitionLink>
                );
              })}
            </nav>
            <HeritageLinkButton
              href={ROUTES.CONTACT}
              variant="gold"
              className={`!px-6 !text-[15px] ${
                isActivePath(ROUTES.CONTACT)
                  ? "!bg-royal !text-white hover:!bg-plum"
                  : ""
              }`}
            >
              Get in touch
            </HeritageLinkButton>
          </div>

          <button
            type="button"
            onClick={openMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-royal/30 text-royal transition-colors hover:border-royal hover:bg-lavender lg:hidden"
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
      </header>
      <MobileMenuDrawer />
    </>
  );
};
