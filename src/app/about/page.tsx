import type { ReactElement } from "react";
import type { Metadata } from "next";

import aboutEssexLandscape from "@/images/about-essex-landscape.jpg";
import aboutStory from "@/images/about-story.jpg";
import heroAbout from "@/images/hero-about.jpg";

import { RevealSection } from "@/components/motion/RevealSection";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { LeadershipGrid } from "@/components/sections/LeadershipGrid";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { PageHero } from "@/components/sections/PageHero";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { ROUTES } from "@/lib/routes";
import {
  CORE_VALUES,
  HOME_FACTS,
  LEADERSHIP_PROFILES,
  NAME_MEANINGS,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "The meaning behind the Crowned Heritage name, our mission and vision, our values in practice, our leadership team and where we are based.",
};

const AboutPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <PageHero
        title="A home where every child's story is honoured"
        description="Crowned Heritage is a new, independent provider of children's residential care in [Town or County], founded to give young people the stability, respect and ambition every child deserves."
        imageSrc={heroAbout}
        imageAlt="Crowned Heritage: a warm, welcoming home for young people"
        breadcrumbs={[{ label: "Home", href: ROUTES.HOME }, { label: "About" }]}
      />

      {/* Why we exist */}
      <section className="section-y bg-ivory">
        <div className="container-ch">
          <RevealSection className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <p className="t-eyebrow">Why we exist</p>
              <h2 className="t-h2 mt-3">The meaning behind our name</h2>
              <p className="mt-4 max-w-[620px] text-[16px] leading-[26px] text-charcoal">
                Too many young people in care are moved from place to place, and lose sight of their
                own worth and story along the way. Our name is our answer to that.
              </p>
            </div>
            <PhotoPlaceholder
              label="Sunlit moment in a family-style home"
              src={aboutStory}
              className="h-[240px] rounded-card sm:h-[300px]"
            />
          </RevealSection>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {NAME_MEANINGS.map((item, index) => {
              const isHeritage = item.id === "heritage";
              return (
                <RevealSection key={item.id} delay={index * 0.06} className="h-full">
                  <article
                    className={`h-full rounded-card p-8 ${
                      isHeritage ? "bg-royal" : "border border-lavender-border bg-white"
                    }`}
                  >
                    <HeritageIcon
                      name={isHeritage ? "sprout-growth" : "crown"}
                      className="h-7 w-7 text-gold"
                    />
                    <h3
                      className={`mt-4 font-serif text-[32px] font-medium leading-9 ${
                        isHeritage ? "!text-white" : "text-plum"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className={`mt-3 text-[15px] leading-6 ${isHeritage ? "text-white" : "text-charcoal"}`}>
                      {item.description}
                    </p>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission and vision */}
      <section className="bg-royal py-16 lg:py-[64px]">
        <div className="container-ch grid gap-10 md:grid-cols-2 md:gap-8">
          <RevealSection className="border-t-2 border-gold pt-8">
            <p className="t-eyebrow !text-gold-light">Our mission</p>
            <p className="mt-4 font-serif text-[30px] font-medium leading-[36px] text-white lg:text-[34px] lg:leading-[40px]">
              To provide safe, nurturing homes where children and young people feel valued, heal from
              the past and build confident futures.
            </p>
          </RevealSection>
          <RevealSection delay={0.08} className="border-t-2 border-gold pt-8">
            <p className="t-eyebrow !text-gold-light">Our vision</p>
            <p className="mt-4 font-serif text-[30px] font-medium leading-[36px] text-white lg:text-[34px] lg:leading-[40px]">
              A future where every young person in care knows their worth and has a home that helps
              them reach it.
            </p>
          </RevealSection>
        </div>
      </section>

      {/* Values in practice */}
      <section className="section-y bg-ivory">
        <div className="container-ch">
          <RevealSection>
            <h2 className="t-h2">Our values in practice</h2>
          </RevealSection>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {CORE_VALUES.map((value) => (
              <li key={value.id} className="border-t border-lavender-border py-7">
                <RevealSection className="flex gap-4">
                  <HeritageIcon name="crown" className="mt-1.5 h-6 w-6 shrink-0 text-gold" />
                  <div>
                    <h3 className="font-serif text-[28px] font-medium leading-8">{value.title}</h3>
                    <p className="mt-2 text-[15px] leading-6 text-charcoal">{value.description}</p>
                    <p className="mt-2 text-[14px] leading-[22px] text-royal">
                      <strong className="font-bold">What it looks like:</strong> {value.practice}
                    </p>
                  </div>
                </RevealSection>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-y bg-white">
        <div className="container-ch">
          <RevealSection>
            <p className="t-eyebrow">Leadership</p>
            <h2 className="t-h2 mt-3">The people behind the home</h2>
            <p className="mt-4 max-w-[540px] text-[16px] leading-[26px] text-charcoal">
              Commissioners and families should know exactly who is responsible for care. Our
              leadership team is named, qualified and accountable.
            </p>
          </RevealSection>
          <LeadershipGrid profiles={LEADERSHIP_PROFILES} />
        </div>
      </section>

      {/* Where we are */}
      <section className="section-y bg-ivory">
        <div className="container-ch grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <RevealSection direction="left">
            <p className="t-eyebrow">Where we are</p>
            <h2 className="t-h2 mt-3">Rooted in [County]</h2>
            <p className="mt-4 max-w-[460px] text-[16px] leading-[26px] text-charcoal">
              Our first home is in a quiet residential area of [County], close to good schools, green
              space and community activities. To protect the young people who will live there, we
              never publish the home&apos;s address.
            </p>
          </RevealSection>
          <RevealSection direction="right" className="space-y-6">
            <PhotoPlaceholder
              label="Essex countryside near our first home"
              src={aboutEssexLandscape}
              className="h-[220px] rounded-band sm:h-[260px]"
            />
            <dl className="grid grid-cols-2 gap-x-8 gap-y-8 rounded-band bg-lavender p-8 sm:p-10">
              {HOME_FACTS.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-serif text-[40px] font-medium leading-[44px] text-royal">
                    {fact.value}
                  </dt>
                  <dd className="mt-1 text-[14px] leading-5 text-charcoal">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </RevealSection>
        </div>
      </section>

      <CtaBanner title="Would you like to know more?" ctaLabel="Get in touch" ctaHref={ROUTES.CONTACT} />
    </SectionErrorBoundary>
  );
};

export default AboutPage;
