import type { ReactElement } from "react";
import type { Metadata } from "next";

import approachAgeNeeds from "@/images/approach-age-needs.jpg";
import approachEducation from "@/images/approach-education.jpg";
import approachFamily from "@/images/approach-family.jpg";
import approachWellbeing from "@/images/approach-wellbeing.jpg";
import heroApproach from "@/images/hero-approach.jpg";

import { RevealSection } from "@/components/motion/RevealSection";
import { ApproachPillarsList } from "@/components/sections/ApproachPillarsList";
import { DayInHomeTimeline } from "@/components/sections/DayInHomeTimeline";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { PageHero } from "@/components/sections/PageHero";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { BRAND } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import {
  APPROACH_PILLARS,
  DAILY_ROUTINE_STEPS,
  HOME_AT_A_GLANCE,
  PACE_ITEMS,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Our approach",
  description:
    "Crowned Heritage's trauma-informed, PACE-based model of care, a typical day in our home, and how we will support education, health, family and identity.",
};

const OurApproachPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <PageHero
        title="Care that heals, routines that hold, ambition that lifts"
        description="Our model of care is trauma-informed and relationship-based. Here is how we will look after the young people who live with us."
        imageSrc={heroApproach}
        imageAlt="Hands around mugs at a kitchen table"
        breadcrumbs={[{ label: "Home", href: ROUTES.HOME }, { label: "Our approach" }]}
      />

      {/* Model of care */}
      <section className="section-y bg-ivory">
        <div className="container-ch">
          <RevealSection className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="t-eyebrow">Our model of care</p>
              <h2 className="t-h2 mt-3 max-w-[460px]">Trauma-informed, built on PACE</h2>
            </div>
            <p className="text-[16px] leading-[26px] text-charcoal lg:pt-6">
              Many children in care have lived through experiences no child should. We will see
              behaviour as communication, and respond with the four attitudes of PACE, developed by
              Dr Dan Hughes, so young people feel safe enough to connect. [Confirm the final model
              with your Registered Manager.]
            </p>
          </RevealSection>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PACE_ITEMS.map((item, index) => (
              <li key={item.id}>
                <RevealSection delay={index * 0.06} className="h-full">
                  <article className="h-full rounded-card border border-lavender-border bg-white p-6">
                    <span aria-hidden="true" className="block font-serif text-[52px] font-medium leading-[52px] text-gold-text">
                      {item.letter}
                    </span>
                    <h3 className="mt-3 font-sans text-[16px] font-bold leading-6 text-plum">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[22px] text-charcoal">{item.description}</p>
                  </article>
                </RevealSection>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DayInHomeTimeline steps={DAILY_ROUTINE_STEPS} />

      <ApproachPillarsList
        pillars={APPROACH_PILLARS}
        images={{
          education: approachEducation,
          health: approachWellbeing,
          identity: approachFamily,
        }}
      />

      {/* Home at a glance */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="container-ch">
          <RevealSection className="rounded-band border border-gold bg-white p-7 sm:p-10">
            <p className="t-eyebrow">Who we plan to support</p>
            <h2 className="t-h2 mt-3">Our home at a glance</h2>
            <PhotoPlaceholder
              label="A home shaped around each young person's age and needs"
              src={approachAgeNeeds}
              className="mt-6 h-[200px] rounded-card sm:h-[260px]"
              sizes="(min-width: 1024px) 1000px, 100vw"
            />
            <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_AT_A_GLANCE.map((item) => (
                <div key={item.label}>
                  <dt className="text-[13px] font-bold leading-5 text-plum">{item.label}</dt>
                  <dd className="mt-1 text-[16px] leading-6 text-charcoal">{item.value}</dd>
                </div>
              ))}
            </dl>
          </RevealSection>
        </div>
      </section>

      {/* Safeguarding */}
      <section className="bg-lavender py-16 lg:py-[84px]">
        <div className="container-ch grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <RevealSection>
            <h2 className="t-h2">Safeguarding comes first</h2>
            <p className="mt-5 max-w-[760px] text-[16px] leading-[27px] text-charcoal">
              Every member of staff will hold an enhanced DBS check and complete safeguarding
              training before starting. We will work openly with the local authority designated
              officer (LADO), Ofsted and each child&apos;s social worker, and we will never publish
              anything that could identify a young person or their home.
            </p>
            <p className="sr-only">{BRAND.OFSTED_NOTICE}</p>
          </RevealSection>
          <HeritageLinkButton href={ROUTES.SAFEGUARDING} variant="purple" className="self-start">
            Read our safeguarding summary
          </HeritageLinkButton>
        </div>
      </section>
    </SectionErrorBoundary>
  );
};

export default OurApproachPage;
