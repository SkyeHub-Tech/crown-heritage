import type { ReactElement } from "react";
import type { Metadata } from "next";
import { Check } from "lucide-react";

import careersTeam from "@/images/careers-team.jpg";
import heroCareers from "@/images/hero-careers.jpg";

import { CareersInterestForm } from "@/components/contact/CareersInterestForm";
import { RevealSection } from "@/components/motion/RevealSection";
import { CareerBenefitsList } from "@/components/sections/CareerBenefitsList";
import { CareerRolesSection } from "@/components/sections/CareerRolesSection";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { PageHero } from "@/components/sections/PageHero";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { ROUTES } from "@/lib/routes";
import {
  CAREER_BENEFITS,
  FOUNDING_ROLES,
  SAFER_RECRUITMENT_CHECKS,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Founding roles at Crowned Heritage: what you can expect from us, the roles we are building ahead of opening, and our safer recruitment commitment.",
};

const CareersPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <PageHero
        variant="purple"
        imageSrc={heroCareers}
        title="Help us build a home that changes lives"
        description="We are bringing together a small founding team of warm, skilled people. If you believe every child deserves to be treated like royalty, we would love to hear from you."
        breadcrumbs={[{ label: "Home", href: ROUTES.HOME }, { label: "Careers" }]}
        primaryCta={{ label: "Register your interest", href: "#register-interest" }}
      />

      <section className="section-y bg-ivory">
        <div className="container-ch">
          <RevealSection>
            <p className="t-eyebrow">Why join us</p>
            <h2 className="t-h2 mt-3">What you can expect from us</h2>
          </RevealSection>
          <PhotoPlaceholder
            label="The founding team at work together"
            src={careersTeam}
            className="mt-8 h-[220px] rounded-card sm:h-[300px] lg:h-[360px]"
            sizes="(min-width: 1024px) 1100px, 100vw"
          />
          <CareerBenefitsList benefits={CAREER_BENEFITS} />
        </div>
      </section>

      <CareerRolesSection roles={FOUNDING_ROLES} />

      <section className="bg-ivory pb-16 pt-16 lg:pb-[72px] lg:pt-[72px]">
        <div className="container-ch grid gap-10 lg:grid-cols-2 lg:gap-16">
          <RevealSection>
            <p className="t-eyebrow">Safer recruitment</p>
            <h2 className="t-h2 mt-3 max-w-[460px]">Our commitment to keeping children safe</h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-6 text-charcoal">
              We follow safer recruitment practice in line with the Children&apos;s Homes (England)
              Regulations 2015 and Keeping Children Safe guidance. All offers are subject to:
            </p>
          </RevealSection>
          <ul className="grid gap-3 sm:grid-cols-2">
            {SAFER_RECRUITMENT_CHECKS.map((check) => (
              <li
                key={check}
                className="flex items-start gap-3 rounded-[10px] bg-lavender px-4 py-3.5 text-[14px] leading-[22px] text-plum"
              >
                <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-royal" strokeWidth={2.5} />
                <span>{check}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CareersInterestForm roles={FOUNDING_ROLES} />
    </SectionErrorBoundary>
  );
};

export default CareersPage;
