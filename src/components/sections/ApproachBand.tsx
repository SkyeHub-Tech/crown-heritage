import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { ROUTES } from "@/lib/routes";
import type { ApproachBandProps } from "@/types/components";

export const ApproachBand = ({ points }: ApproachBandProps): ReactElement => {
  return (
    <section className="section-y bg-royal">
      <div className="container-ch">
        <RevealSection className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="t-eyebrow !text-gold">Our approach</p>
            <h2 className="t-h2 mt-3 max-w-[560px] !text-white">
              Care that understands where a child has been
            </h2>
          </div>
          <HeritageLinkButton href={ROUTES.OUR_APPROACH} variant="outline-light" className="self-start sm:self-auto">
            How we will care
          </HeritageLinkButton>
        </RevealSection>

        <ol className="mt-12 grid overflow-hidden rounded-card border border-gold/40 lg:grid-cols-3">
          {points.map((point, index) => (
            <li
              key={point.id}
              className="border-gold/40 p-7 [&:not(:first-child)]:border-t lg:p-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-t-0"
            >
              <span className="block font-serif text-[34px] font-semibold leading-none text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-sans text-[18px] font-bold leading-6 !text-white">
                {point.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-6 text-white">{point.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
