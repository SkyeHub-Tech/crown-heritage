import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import type { CareerBenefitsListProps } from "@/types/components";

export const CareerBenefitsList = ({ benefits }: CareerBenefitsListProps): ReactElement => {
  return (
    <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {benefits.map((benefit, index) => (
        <li key={benefit.id}>
          <RevealSection delay={index * 0.04} className="h-full">
            <article className="flex h-full items-start gap-4 rounded-card border border-lavender-border bg-white p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lavender text-royal">
                <HeritageIcon name="crown" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-sans text-[16px] font-bold leading-6 text-plum">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-[14px] leading-[22px] text-charcoal">
                  {benefit.description}
                </p>
              </div>
            </article>
          </RevealSection>
        </li>
      ))}
    </ul>
  );
};
