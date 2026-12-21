import type { ReactElement } from "react";

import { BRAND } from "@/lib/constants";
import { REGISTRATION_STEPS } from "@/lib/site-data";
import type { RegistrationStepStatus } from "@/types/content";

const BAR_COLOUR: Record<RegistrationStepStatus, string> = {
  complete: "bg-royal",
  "in-progress": "bg-gold",
  next: "bg-lavender-grey",
  upcoming: "bg-lavender-grey",
};

/**
 * Registration tracker. Colour is never the only cue: every step also has a
 * text label and status. Edit REGISTRATION_STEPS as registration moves, and
 * remove this section on registration day.
 */
export const OfstedRegistrationBanner = (): ReactElement => {
  return (
    <section aria-labelledby="registration-heading" className="bg-lavender">
      <div className="container-ch grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-10 lg:py-9">
        <div>
          <p className="t-eyebrow !text-royal">Our registration journey</p>
          <h2
            id="registration-heading"
            className="mt-2 max-w-[300px] font-serif text-[28px] font-semibold leading-[32px] lg:text-[30px] lg:leading-[36px]"
          >
            {BRAND.OFSTED_BADGE_TITLE}
          </h2>
        </div>

        <ol className="grid gap-3 lg:grid-cols-5 lg:gap-4">
          {REGISTRATION_STEPS.map((step) => (
            <li
              key={step.id}
              className="flex items-center justify-between gap-3 lg:block"
              aria-label={`${step.label}: ${step.statusLabel}`}
            >
              <span
                aria-hidden="true"
                className={`hidden h-1 w-full rounded-full lg:block ${BAR_COLOUR[step.status]}`}
              />
              <span className="flex items-center gap-3 lg:mt-2.5 lg:block">
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 shrink-0 rounded-full lg:hidden ${BAR_COLOUR[step.status]}`}
                />
                <span className="block text-[14px] font-bold leading-5 text-plum">
                  {step.label}
                </span>
              </span>
              <span className="block text-[12px] leading-5 text-charcoal-subtle lg:mt-1">
                {step.statusLabel}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
