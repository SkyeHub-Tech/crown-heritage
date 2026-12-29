"use client";

import type { ReactElement } from "react";

import { HeroParallaxLayer } from "@/components/motion/HeroParallaxLayer";
import { RevealSection } from "@/components/motion/RevealSection";
import { CrownWatermark } from "@/components/ui/CrownWatermark";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { BRAND, LEGAL_NAV_ITEMS } from "@/lib/constants";
import type { LegalPageTemplateProps } from "@/types/components";

export const LegalPageTemplate = ({
  documentData,
}: LegalPageTemplateProps): ReactElement => {
  return (
    <div className="bg-ivory">
      <section className="relative overflow-hidden border-b border-lavender-border bg-gradient-to-br from-royal-deep via-royal to-royal-muted py-12 text-white sm:py-16">
        <HeroParallaxLayer
          mode="background"
          className="pointer-events-none absolute inset-0 origin-top"
        >
          <CrownWatermark
            stroke="rgba(255,255,255,0.08)"
            className="absolute -right-10 top-6 w-[320px] sm:w-[440px] lg:right-16 lg:w-[520px]"
          />
        </HeroParallaxLayer>
        <HeroParallaxLayer mode="content" className="relative mx-auto max-w-container px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold-pale">
            <HeritageIcon name="scales-legal" className="h-4 w-4 text-gold-light" />
            <span>{documentData.statusLabel}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            {documentData.title}
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-lavender/90 sm:text-lg">
            {documentData.subtitle}
          </p>

          <p className="mt-4 text-xs font-semibold text-gold-pale/90">
            Document status: {documentData.lastReviewedLabel}
          </p>
        </HeroParallaxLayer>
      </section>

      <div className="mx-auto max-w-container px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <RevealSection className="mb-8 rounded-2xl border border-gold/45 bg-gold-pale/35 p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <HeritageIcon
                  name="shield-check"
                  className="mt-0.5 h-6 w-6 shrink-0 text-royal"
                />
                <div>
                  <h2 className="font-serif text-base font-medium text-royal sm:text-lg">
                    Pre-Registration Draft Notice
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal-muted">
                    {documentData.summaryNotice}
                  </p>
                </div>
              </div>
            </RevealSection>

            <div className="space-y-7">
              {documentData.sections.map((section, idx) => (
                <RevealSection
                  key={section.id}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-lavender-border/85 bg-white p-6 shadow-card sm:p-8"
                >
                  <h2 className="font-serif text-xl font-medium text-royal sm:text-2xl">
                    {section.heading}
                  </h2>

                  <div className="mt-3.5 space-y-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p key={`${section.id}-p-${pIndex}`}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bulletPoints && section.bulletPoints.length > 0 ? (
                    <ul className="mt-4 space-y-2.5 border-t border-lavender-border/60 pt-4">
                      {section.bulletPoints.map((bullet, bIndex) => (
                        <li
                          key={`${section.id}-b-${bIndex}`}
                          className="flex items-start gap-3 text-sm leading-relaxed text-charcoal-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </RevealSection>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-lavender-border bg-white p-6 shadow-card">
                <h2 className="font-serif text-lg font-medium text-royal">
                  Legal &amp; Policy Summaries
                </h2>
                <ul className="mt-4 divide-y divide-lavender-border/70">
                  {LEGAL_NAV_ITEMS.map((item) => {
                    const isCurrent = item.href === documentData.slug;
                    return (
                      <li key={item.href}>
                        <TransitionLink
                          href={item.href}
                          aria-current={isCurrent ? "page" : undefined}
                          className={`flex items-center justify-between py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                            isCurrent
                              ? "text-royal"
                              : "text-charcoal-muted hover:text-royal"
                          }`}
                        >
                          <span>{item.label}</span>
                          {isCurrent ? (
                            <span className="h-2 w-2 rounded-full bg-gold" />
                          ) : null}
                        </TransitionLink>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-lavender-border bg-lavender-soft p-6">
                <p className="font-serif text-base font-medium text-royal">
                  Regulatory Status
                </p>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                  {BRAND.OFSTED_NOTICE}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
