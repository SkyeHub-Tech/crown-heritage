import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { AudienceLinkCardsProps } from "@/types/components";

export const AudienceLinkCards = ({ links }: AudienceLinkCardsProps): ReactElement => {
  return (
    <section className="section-y bg-ivory">
      <div className="container-ch">
        <RevealSection>
          <SectionHeading
            title="How can we help you?"
            subtitle="Find the right information quickly, whoever you are."
          />
        </RevealSection>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {links.map((link, index) => (
            <li key={link.id}>
              <RevealSection delay={index * 0.06} className="h-full">
                <TransitionLink
                  href={link.href}
                  className="group flex h-full flex-col rounded-card border border-lavender-border bg-white p-7 transition-colors hover:border-gold"
                >
                  <span className="t-eyebrow">{link.eyebrow}</span>
                  <span className="mt-3 font-serif text-[28px] font-semibold leading-8 text-plum">
                    {link.title}
                  </span>
                  <span className="mt-3 text-[15px] leading-6 text-charcoal">
                    {link.description}
                  </span>
                  <span className="mt-6 text-[16px] font-bold text-royal">
                    {link.linkLabel} <span aria-hidden="true">→</span>
                  </span>
                </TransitionLink>
              </RevealSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
