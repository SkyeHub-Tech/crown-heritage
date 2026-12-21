import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { ROUTES } from "@/lib/routes";
import type { PromiseSectionProps } from "@/types/components";

export const PromiseSection = ({
  promises,
  imageSrc,
  imageLabel,
}: PromiseSectionProps): ReactElement => {
  return (
    <section className="section-y bg-white">
      <div className="container-ch grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-[72px]">
        <RevealSection direction="left">
          <div className="rounded-[28px] border-2 border-gold p-2.5">
            <PhotoPlaceholder
              label={imageLabel}
              src={imageSrc}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="h-[340px] rounded-[20px] sm:h-[460px] lg:h-[520px]"
            />
          </div>
        </RevealSection>

        <RevealSection direction="right">
          <p className="t-eyebrow">Our promise</p>
          <h2 className="t-h2 mt-3 max-w-[540px]">
            Our promise to every child who lives with us
          </h2>
          <p className="mt-5 max-w-[560px] text-[16px] leading-[26px] text-charcoal">
            These are the commitments we will hold ourselves to, and the standard we want
            commissioners, social workers and families to measure us by.
          </p>
          <ul className="mt-6 space-y-3.5">
            {promises.map((item) => (
              <li key={item.id} className="flex items-start gap-3 text-[16px] leading-6">
                <HeritageIcon name="crown" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <span>
                  <strong className="font-bold text-plum">{item.lead}</strong> {item.detail}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <HeritageLinkButton href={ROUTES.ABOUT} variant="inline">
              More about us
            </HeritageLinkButton>
          </div>
        </RevealSection>
      </div>
    </section>
  );
};
