import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import type { ApproachPillarsListProps } from "@/types/components";

export const ApproachPillarsList = ({
  pillars,
  images,
}: ApproachPillarsListProps): ReactElement => {
  return (
    <section className="bg-ivory pt-16 lg:pt-24">
      <div className="container-ch">
        <ul>
          {pillars.map((pillar) => {
            const pillarImage = images?.[pillar.id];

            return (
              <li
                key={pillar.id}
                className="border-t border-lavender-border py-9 lg:py-10"
              >
                <RevealSection className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] xl:gap-x-10 xl:gap-y-5">
                  <h3
                    className={`order-1 font-serif text-[30px] font-medium leading-9 xl:col-start-1 xl:row-start-1 ${
                      pillarImage ? "xl:row-span-2" : ""
                    }`.trim()}
                  >
                    {pillar.title}
                  </h3>

                  {pillarImage ? (
                    <PhotoPlaceholder
                      label={pillar.title}
                      src={pillarImage}
                      className="order-3 mt-2 h-[200px] rounded-card sm:h-[260px] xl:col-start-2 xl:row-start-1 xl:mt-0 xl:h-[240px]"
                      sizes="(min-width: 1280px) 60vw, 100vw"
                    />
                  ) : null}

                  <div
                    className={`order-2 xl:col-start-2 ${
                      pillarImage ? "xl:row-start-2" : "xl:row-start-1"
                    }`}
                  >
                    <p className="text-[16px] leading-[26px] text-charcoal">
                      {pillar.description}
                    </p>
                    <p className="mt-3 text-[14px] leading-5 text-royal">
                      {pillar.tags.join(" · ")}
                    </p>
                  </div>
                </RevealSection>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
