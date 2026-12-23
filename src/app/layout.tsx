import type { ReactElement, ReactNode } from "react";
import type { Metadata } from "next";
import "@fontsource/lora/500.css";
import "@fontsource/lora/500-italic.css";
import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/600.css";
import "@fontsource/nunito-sans/700.css";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageTransitionOverlay } from "@/components/motion/PageTransitionOverlay";
import { PageTransitionShell } from "@/components/motion/PageTransitionShell";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { BRAND } from "@/lib/constants";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${BRAND.NAME} | Children's Residential Care`,
    template: `%s | ${BRAND.NAME}`,
  },
  description:
    "Crowned Heritage is developing a small, family-style children's home where young people are safe, valued and helped to grow. Currently applying for registration with Ofsted.",
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps): ReactElement => {
  return (
    <html lang="en-GB">
      <body className="flex min-h-screen flex-col bg-ivory font-sans text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-gold focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-plum"
        >
          Skip to main content
        </a>

        <QueryProvider>
          <ScrollProgressBar />
          <PageTransitionOverlay />
          <SiteHeader />

          <main id="main-content" className="flex-1">
            <PageTransitionShell>{children}</PageTransitionShell>
          </main>

          <SiteFooter />
        </QueryProvider>
      </body>
    </html>
  );
};

export default RootLayout;
