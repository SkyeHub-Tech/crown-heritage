"use client";

import { useEffect, type ReactElement } from "react";

import { HeritageButton } from "@/components/ui/HeritageButton";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { ROUTES } from "@/lib/routes";

interface GlobalErrorPageProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

const GlobalErrorPage = ({
  error,
  reset,
}: GlobalErrorPageProps): ReactElement => {
  useEffect(() => {
    console.error("Application route boundary caught error:", error.message);
  }, [error]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
        Unexpected Error
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium text-royal sm:text-4xl">
        Something went wrong while loading this page
      </h1>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
        We apologise for the inconvenience. Please try loading the section again or return to the homepage.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
        <HeritageButton onClick={reset} variant="gold" showArrow={false}>
          Try again
        </HeritageButton>
        <HeritageLinkButton href={ROUTES.HOME} variant="outline" showArrow={false}>
          Return Home
        </HeritageLinkButton>
      </div>
    </section>
  );
};

export default GlobalErrorPage;
