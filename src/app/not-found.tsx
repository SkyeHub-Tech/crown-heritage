import type { ReactElement } from "react";

import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { ROUTES } from "@/lib/routes";

const NotFoundPage = (): ReactElement => {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold-dark">
        Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-3xl font-medium text-royal sm:text-4xl">
        We could not find the page you were looking for
      </h1>
      <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
        The link may have moved or the address may have been mistyped. Explore Crowned Heritage from our homepage below.
      </p>
      <div className="mt-7">
        <HeritageLinkButton href={ROUTES.HOME} variant="gold">
          Return to Homepage
        </HeritageLinkButton>
      </div>
    </section>
  );
};

export default NotFoundPage;
