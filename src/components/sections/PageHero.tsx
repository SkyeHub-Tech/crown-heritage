import type { ReactElement } from "react";
import Image from "next/image";

import { HeroParallaxLayer } from "@/components/motion/HeroParallaxLayer";
import { CrownWatermark } from "@/components/ui/CrownWatermark";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import type { PageHeroProps } from "@/types/components";

const innerTitle =
  "font-serif font-medium text-[44px] leading-[46px] sm:text-[54px] sm:leading-[58px] lg:text-[64px] lg:leading-[68px]";

/** Dark plum home hero with the photo bleeding in from the right. */
const HomeHero = ({
  title,
  description,
  imageSrc,
  imageAlt,
  eyebrow,
  primaryCta,
  secondaryCta,
}: PageHeroProps): ReactElement => (
  <section className="relative overflow-hidden bg-plum">
    {imageSrc ? (
      <div aria-hidden="true" className="absolute inset-0">
        <HeroParallaxLayer mode="background" className="absolute inset-0 origin-top">
          <Image
            src={imageSrc}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-right opacity-60 lg:opacity-100"
          />
        </HeroParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-r from-plum via-plum/90 via-45% to-plum/10 lg:from-plum lg:via-plum/85 lg:via-40% lg:to-plum/0" />
      </div>
    ) : null}
    <span className="sr-only">{imageAlt}</span>
    <HeroParallaxLayer mode="content" className="container-ch relative py-16 sm:py-20 lg:py-[108px]">
      <div className="max-w-[640px]">
        {eyebrow ? <p className="t-eyebrow !text-gold-light">{eyebrow}</p> : null}
        <h1 className="t-display mt-5 !text-white">{title}</h1>
        <p className="t-lead mt-6 max-w-[520px] text-white">{description}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          {primaryCta ? (
            <HeritageLinkButton href={primaryCta.href} variant="gold">
              {primaryCta.label}
            </HeritageLinkButton>
          ) : null}
          {secondaryCta ? (
            <HeritageLinkButton href={secondaryCta.href} variant="outline-light">
              {secondaryCta.label}
            </HeritageLinkButton>
          ) : null}
        </div>
      </div>
    </HeroParallaxLayer>
  </section>
);

export const PageHero = (props: PageHeroProps): ReactElement => {
  const {
    title,
    description,
    imageSrc,
    imageAlt,
    primaryCta,
    variant = "lavender",
    isHomeHero = false,
  } = props;

  if (isHomeHero) {
    return <HomeHero {...props} />;
  }

  if (variant === "purple") {
    return (
      <section className="relative overflow-hidden bg-royal">
        {imageSrc ? (
          <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-1/2 overflow-hidden lg:block">
            <HeroParallaxLayer mode="background" className="absolute inset-0 origin-top">
              <Image src={imageSrc} alt="" fill priority sizes="50vw" className="object-cover" />
            </HeroParallaxLayer>
            <div className="absolute inset-0 bg-gradient-to-r from-royal via-royal/60 to-royal/10" />
          </div>
        ) : (
          <HeroParallaxLayer
            mode="background"
            className="pointer-events-none absolute inset-0 origin-top"
          >
            <CrownWatermark
              stroke="rgba(255,255,255,0.1)"
              className="absolute -right-6 top-14 hidden w-[480px] sm:block lg:right-16 lg:w-[560px]"
            />
          </HeroParallaxLayer>
        )}
        <HeroParallaxLayer mode="content" className="container-ch relative py-14 sm:py-16 lg:py-20">
          <h1 className={`${innerTitle} max-w-[640px] !text-white`}>{title}</h1>
          <p className="t-lead mt-6 max-w-[560px] text-white">{description}</p>
          {primaryCta ? (
            <div className="mt-8">
              <HeritageLinkButton href={primaryCta.href} variant="gold">
                {primaryCta.label}
              </HeritageLinkButton>
            </div>
          ) : null}
        </HeroParallaxLayer>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-lavender">
      <HeroParallaxLayer mode="background" className="pointer-events-none absolute inset-0 origin-top">
        <CrownWatermark
          stroke="rgba(75,42,104,0.06)"
          className="absolute -left-10 top-10 hidden w-[420px] sm:block lg:w-[520px]"
        />
      </HeroParallaxLayer>
      <div className="container-ch relative py-12 sm:py-14 lg:py-[52px]">
        <div
          className={`grid items-center gap-10 ${
            imageAlt ? "lg:grid-cols-[1.15fr_1fr] lg:gap-16" : ""
          }`}
        >
          <HeroParallaxLayer mode="content" className={imageAlt ? "" : "py-4 lg:py-10"}>
            <h1 className={`${innerTitle} max-w-[640px]`}>{title}</h1>
            <p className="t-lead mt-6 max-w-[560px] text-charcoal">{description}</p>
          </HeroParallaxLayer>
          {imageAlt ? (
            <div className="h-[260px] overflow-hidden rounded-card sm:h-[320px] lg:h-[330px]">
              <HeroParallaxLayer mode="inline" className="-my-10 h-[calc(100%+5rem)]">
                <PhotoPlaceholder
                  label={imageAlt}
                  src={imageSrc}
                  tone="mid"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="h-full"
                />
              </HeroParallaxLayer>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
};
