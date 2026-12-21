import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import type { LeadershipGridProps } from "@/types/components";

export const LeadershipGrid = ({ profiles }: LeadershipGridProps): ReactElement => {
  return (
    <ul className="mt-12 grid gap-6 md:grid-cols-3">
      {profiles.map((profile, index) => (
        <li key={profile.id}>
          <RevealSection delay={index * 0.06}>
            <PhotoPlaceholder
              label={profile.photoLabel}
              className="aspect-[1/0.95] rounded-card"
            />
            <h3 className="mt-5 font-serif text-[26px] font-semibold leading-8 text-plum">
              {profile.name}
            </h3>
            <p className="t-eyebrow mt-2.5 !text-[12px]">{profile.role}</p>
            <p className="mt-3 text-[15px] leading-6 text-charcoal">{profile.bio}</p>
          </RevealSection>
        </li>
      ))}
    </ul>
  );
};
