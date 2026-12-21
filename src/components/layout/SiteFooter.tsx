"use client";

import type { ReactElement } from "react";

import { CrownedHeritageLogo } from "@/components/ui/CrownedHeritageLogo";
import { TransitionLink } from "@/components/ui/TransitionLink";
import {
  BRAND,
  CONTACT_PLACEHOLDERS,
  FOOTER_EXPLORE_ITEMS,
  LEGAL_NAV_ITEMS,
} from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

const footerLink =
  "text-[14px] leading-5 text-white underline underline-offset-2 transition-colors hover:text-gold-light";

const FooterBottomBar = (): ReactElement => (
  <div className="border-t border-white/15">
    <div className="container-ch flex flex-col gap-2 py-5 text-[12px] leading-5 text-lavender-grey lg:flex-row lg:items-center lg:justify-between">
      <p>
        {BRAND.LEGAL_LINE}, company no. {CONTACT_PLACEHOLDERS.COMPANY_NUMBER} · Registered
        office: [address]
      </p>
      <p>{BRAND.OFSTED_NOTICE}</p>
    </div>
  </div>
);

export const SiteFooter = (): ReactElement => {
  return (
    <footer className="bg-plum text-white">
      <div className="container-ch grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <TransitionLink href={ROUTES.HOME} className="group inline-block rounded-lg">
            <CrownedHeritageLogo variant="light" compact />
          </TransitionLink>
          <p className="mt-4 max-w-[220px] text-[14px] leading-5 text-white">
            {BRAND.TAGLINE}
          </p>
        </div>

        <div>
          <h2 className="font-sans text-[14px] font-bold leading-5 !text-white">Explore</h2>
          <ul className="mt-4 space-y-3">
            {FOOTER_EXPLORE_ITEMS.map((item) => (
              <li key={item.href}>
                <TransitionLink href={item.href} className={footerLink}>
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[14px] font-bold leading-5 !text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-[14px] leading-5 text-white">
            <li>{CONTACT_PLACEHOLDERS.PHONE_DISPLAY}</li>
            <li>
              <a href={`mailto:${CONTACT_PLACEHOLDERS.GENERAL_EMAIL}`} className="hover:text-gold-light">
                {CONTACT_PLACEHOLDERS.GENERAL_EMAIL}
              </a>
            </li>
            <li>{CONTACT_PLACEHOLDERS.REGISTERED_OFFICE}</li>
          </ul>
        </div>

        <div>
          <h2 className="font-sans text-[14px] font-bold leading-5 !text-white">Policies</h2>
          <ul className="mt-4 space-y-3">
            {LEGAL_NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <TransitionLink href={item.href} className={footerLink}>
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FooterBottomBar />
    </footer>
  );
};
