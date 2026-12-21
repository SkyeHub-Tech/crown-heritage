import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { CrownWatermark } from "@/components/ui/CrownWatermark";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import type { CtaBannerProps } from "@/types/components";

/**
 * "band": full-width purple strip with a gold button (About page).
 * "card": rounded lavender feature band with a purple button (Home page).
 */
export const CtaBanner = ({
  title,
  description,
  ctaLabel,
  ctaHref,
  variant = "band",
}: CtaBannerProps): ReactElement => {
  if (variant === "card") {
    return (
      <section className="bg-ivory pb-16 pt-4 lg:pb-[104px]">
        <div className="container-ch">
          <RevealSection className="relative overflow-hidden rounded-band bg-lavender px-7 py-10 sm:px-12 lg:px-[52px] lg:py-12">
            <CrownWatermark
              stroke="rgba(75,42,107,0.1)"
              className="pointer-events-none absolute -bottom-3 -right-3 w-[170px] sm:w-[240px]"
            />
            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[560px]">
                <h2 className="font-serif text-[32px] font-semibold leading-[36px] lg:text-[36px] lg:leading-[40px]">
                  {title}
                </h2>
                {description ? (
                  <p className="mt-3 text-[16px] leading-[26px] text-charcoal">{description}</p>
                ) : null}
              </div>
              <HeritageLinkButton href={ctaHref} variant="purple" className="self-start lg:mr-4">
                {ctaLabel}
              </HeritageLinkButton>
            </div>
          </RevealSection>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-royal py-12 lg:py-[54px]">
      <div className="container-ch flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-serif text-[32px] font-semibold leading-[38px] !text-white lg:text-[38px] lg:leading-[44px]">
          {title}
        </h2>
        <HeritageLinkButton href={ctaHref} variant="gold" className="self-start sm:self-auto">
          {ctaLabel}
        </HeritageLinkButton>
      </div>
    </section>
  );
};
