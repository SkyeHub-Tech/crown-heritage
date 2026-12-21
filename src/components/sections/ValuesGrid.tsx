import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ValuesGridProps } from "@/types/components";

export const ValuesGrid = ({
  values,
  title = "What we stand for",
  subtitle,
}: ValuesGridProps): ReactElement => {
  return (
    <section className="section-y bg-ivory">
      <div className="container-ch">
        <RevealSection>
          <SectionHeading title={title} subtitle={subtitle} showCrownDivider />
        </RevealSection>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <li key={value.id}>
              <RevealSection delay={index * 0.06} className="h-full">
                <article className="h-full rounded-card border border-lavender-border bg-white p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-lavender text-royal">
                    <HeritageIcon name={value.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-6 font-serif text-[28px] font-semibold leading-8 text-plum">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-6 text-charcoal">
                    {value.description}
                  </p>
                </article>
              </RevealSection>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
