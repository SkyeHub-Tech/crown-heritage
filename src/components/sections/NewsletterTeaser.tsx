import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { NewsletterCard } from "@/components/sections/NewsletterCard";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { ROUTES } from "@/lib/routes";
import type { NewsletterTeaserProps } from "@/types/components";

export const NewsletterTeaser = ({ posts }: NewsletterTeaserProps): ReactElement => {
  return (
    <section className="section-y border-y border-lavender-border bg-white">
      <div className="container-ch">
        <RevealSection className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="t-eyebrow">Newsletters</p>
            <h2 className="t-h2 mt-3">News from Crowned Heritage</h2>
            <p className="mt-3 text-[16px] leading-[26px] text-charcoal">
              Follow our journey as we prepare to open our first home.
            </p>
          </div>
          <HeritageLinkButton href={ROUTES.NEWSLETTERS} variant="outline" className="self-start sm:self-auto">
            View all newsletters
          </HeritageLinkButton>
        </RevealSection>

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post, index) => (
            <li key={post.slug}>
              <RevealSection delay={index * 0.06} className="h-full">
                <NewsletterCard post={post} />
              </RevealSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
