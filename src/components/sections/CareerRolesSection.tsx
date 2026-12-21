import type { ReactElement } from "react";

import { RevealSection } from "@/components/motion/RevealSection";
import { HeritageLinkButton } from "@/components/ui/HeritageLinkButton";
import { ROUTES } from "@/lib/routes";
import type { CareerRolesSectionProps } from "@/types/components";

export const CareerRolesSection = ({ roles }: CareerRolesSectionProps): ReactElement => {
  return (
    <section className="bg-white py-16 lg:py-[88px]">
      <div className="container-ch">
        <RevealSection>
          <h2 className="t-h2">Founding roles</h2>
          <p className="mt-3 text-[16px] leading-[26px] text-charcoal">
            We are building our team ahead of opening. Start dates will follow registration.
          </p>
        </RevealSection>

        <ul className="mt-9 border-b border-lavender-border">
          {roles.map((role) => (
            <li
              key={role.id}
              className="grid gap-4 border-t border-lavender-border py-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto] md:items-center md:gap-8"
            >
              <div>
                <h3 className="font-serif text-[28px] font-semibold leading-8">{role.title}</h3>
                <p className="mt-1.5 text-[14px] leading-5 text-charcoal">{role.summary}</p>
              </div>
              <p className="text-[13px] leading-5 text-royal">{role.requirements}</p>
              <HeritageLinkButton
                href={`${ROUTES.CAREERS}?role=${role.id}#register-interest`}
                variant="outline"
                className="self-start md:self-auto"
              >
                Express interest
              </HeritageLinkButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
