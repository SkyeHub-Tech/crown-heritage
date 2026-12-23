import type { ReactElement } from "react";
import type { Metadata } from "next";

import { NewsletterSubscribeForm } from "@/components/contact/NewsletterSubscribeForm";
import { RevealSection } from "@/components/motion/RevealSection";
import { NewsletterBrowser } from "@/components/sections/NewsletterBrowser";
import { PageHero } from "@/components/sections/PageHero";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { NEWSLETTER_POSTS } from "@/lib/newsletter-data";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Newsletters",
  description:
    "Updates on Crowned Heritage's registration, our home, our team and the community we are becoming part of.",
};

const NewslettersPage = (): ReactElement => {
  const featured = NEWSLETTER_POSTS[0];

  return (
    <SectionErrorBoundary>
      <PageHero
        title="Newsletters"
        description="Updates on our registration, our home, our team and the community we are becoming part of."
        breadcrumbs={[{ label: "Home", href: ROUTES.HOME }, { label: "Newsletters" }]}
      />

      <section className="bg-ivory py-12 lg:py-[48px]">
        <div className="container-ch">
          <RevealSection>
            <TransitionLink
              href={`${ROUTES.NEWSLETTERS}/${featured.slug}`}
              className="group grid overflow-hidden rounded-card border border-lavender-border bg-white transition-colors hover:border-gold md:grid-cols-2"
            >
              <PhotoPlaceholder label={featured.photoLabel} src={featured.image} tone="mid" className="min-h-[240px] md:min-h-[320px]" />
              <span className="flex flex-col justify-center p-7 sm:p-10">
                <span className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-gold px-3 py-1 text-[12px] font-bold leading-4 text-plum">
                    Latest
                  </span>
                  <span className="rounded-full bg-lavender px-3 py-1 text-[12px] font-bold leading-4 text-plum">
                    {featured.category}
                  </span>
                  <span className="text-[13px] leading-5 text-charcoal-subtle">
                    {featured.date} · {featured.readTime}
                  </span>
                </span>
                <span className="mt-5 font-serif text-[32px] font-medium leading-[36px] text-plum lg:text-[38px] lg:leading-[42px]">
                  {featured.title}
                </span>
                <span className="mt-4 text-[16px] leading-[26px] text-charcoal">{featured.excerpt}</span>
                <span className="mt-6 text-[16px] font-bold text-royal">
                  Read the full story <span aria-hidden="true">→</span>
                </span>
              </span>
            </TransitionLink>
          </RevealSection>

          <NewsletterBrowser posts={NEWSLETTER_POSTS} />
        </div>
      </section>

      <section className="bg-royal py-14 lg:py-[60px]">
        <div className="container-ch grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-serif text-[34px] font-medium leading-[40px] !text-white lg:text-[40px] lg:leading-[46px]">
              Get our newsletter by email
            </h2>
            <p className="mt-3 text-[16px] leading-[26px] text-white">
              One short update a month. Unsubscribe at any time. See our{" "}
              <TransitionLink href={ROUTES.PRIVACY_POLICY} className="underline underline-offset-2">
                privacy policy
              </TransitionLink>
              .
            </p>
          </div>
          <NewsletterSubscribeForm />
        </div>
      </section>
    </SectionErrorBoundary>
  );
};

export default NewslettersPage;
