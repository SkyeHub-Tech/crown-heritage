import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import type { DayInHomeTimelineProps } from "@/types/components";

export const DayInHomeTimeline = ({ steps }: DayInHomeTimelineProps): ReactElement => {
  return (
    <section className="bg-royal py-16 lg:py-[88px]">
      <div className="container-ch">
        <RevealSection>
          <p className="t-eyebrow !text-gold">Everyday life</p>
          <h2 className="t-h2 mt-3 !text-white">A day in our home</h2>
        </RevealSection>

        <ol className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.id} className="border-t-2 border-gold pt-5">
              <RevealSection delay={index * 0.05}>
                <p className="t-eyebrow !text-gold-light">{step.timeOfDay}</p>
                <h3 className="mt-3 font-serif text-[28px] font-semibold leading-8 !text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-[15px] leading-6 text-white">{step.summary}</p>
              </RevealSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
