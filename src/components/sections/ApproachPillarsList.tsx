import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import type { ApproachPillarsListProps } from "@/types/components";

export const ApproachPillarsList = ({ pillars }: ApproachPillarsListProps): ReactElement => {
  return (
    <section className="bg-ivory pt-16 lg:pt-24">
      <div className="container-ch">
        <ul>
          {pillars.map((pillar) => (
            <li key={pillar.id} className="border-t border-lavender-border py-9 lg:py-10">
              <RevealSection className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10">
                <h3 className="font-serif text-[30px] font-semibold leading-9">{pillar.title}</h3>
                <div>
                  <p className="text-[16px] leading-[26px] text-charcoal">{pillar.description}</p>
                  <p className="mt-3 text-[14px] leading-5 text-royal">
                    {pillar.tags.join(" · ")}
                  </p>
                </div>
              </RevealSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
