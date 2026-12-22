import type { ReactElement } from "react";
import type { Metadata } from "next";

import heroHome from "@/images/hero-home.jpg";
import homeJoinSofa from "@/images/home-join-sofa.jpg";

import { ApproachBand } from "@/components/sections/ApproachBand";
import { AudienceLinkCards } from "@/components/sections/AudienceLinkCards";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { NewsletterTeaser } from "@/components/sections/NewsletterTeaser";
import { OfstedRegistrationBanner } from "@/components/sections/OfstedRegistrationBanner";
import { PageHero } from "@/components/sections/PageHero";
import { PromiseSection } from "@/components/sections/PromiseSection";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { BRAND } from "@/lib/constants";
import { NEWSLETTER_POSTS } from "@/lib/newsletter-data";
import { ROUTES } from "@/lib/routes";
import {
  AUDIENCE_LINKS,
  CORE_VALUES,
  HOME_APPROACH_POINTS,
  PROMISES,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: `${BRAND.NAME} | Children's residential care`,
  description:
    "Every child deserves to be treated like royalty. Crowned Heritage is a small, family-style children's home where young people are safe, valued and helped to grow. Currently applying for registration with Ofsted.",
};

const HomePage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <PageHero
        isHomeHero
        eyebrow="Children's residential care · [Town, County]"
        title="Every child deserves to be treated like royalty."
        description="A small, family-style children's home where young people are safe, valued and helped to grow into who they are meant to be."
        imageSrc={heroHome}
        imageAlt="Warm sunlit table where a carer supports a young person, seen from behind"
        primaryCta={{ label: "Get in touch", href: ROUTES.CONTACT }}
        secondaryCta={{ label: "Read our approach", href: ROUTES.OUR_APPROACH }}
      />

      <OfstedRegistrationBanner />

      <ValuesGrid
        values={CORE_VALUES}
        subtitle="Four values shape every decision we make, from who we hire to how we decorate a bedroom."
      />

      <PromiseSection
        promises={PROMISES}
        imageSrc={homeJoinSofa}
        imageLabel="A warm, welcoming lounge with sofa, cushions and natural daylight"
      />

      <ApproachBand points={HOME_APPROACH_POINTS} />

      <AudienceLinkCards links={AUDIENCE_LINKS} />

      <NewsletterTeaser posts={NEWSLETTER_POSTS.slice(0, 3)} />

      <CtaBanner
        variant="card"
        title="Join our founding team"
        description="We are looking for a Registered Manager, deputies and residential support workers who want to build something special from day one."
        ctaLabel="Register your interest"
        ctaHref={`${ROUTES.CAREERS}#register-interest`}
      />
    </SectionErrorBoundary>
  );
};

export default HomePage;
