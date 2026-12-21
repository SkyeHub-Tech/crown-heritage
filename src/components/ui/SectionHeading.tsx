import type { ReactElement } from "react";

import { HeritageIcon } from "@/components/ui/HeritageIcon";
import type { SectionHeadingProps } from "@/types/components";

export const SectionHeading = ({
  title,
  subtitle,
  eyebrow,
  align = "center",
  showCrownDivider = false,
  light = false,
}: SectionHeadingProps): ReactElement => {
  const alignmentClass =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-[680px] flex-col ${alignmentClass}`.trim()}>
      {showCrownDivider ? (
        <HeritageIcon
          name="crown"
          className="mb-5 h-7 w-7 text-gold"
        />
      ) : null}
      {eyebrow ? (
        <p className={`t-eyebrow mb-3 ${light ? "!text-gold" : ""}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`t-h2 ${light ? "!text-white" : ""}`}>{title}</h2>
      {subtitle ? (
        <p className={`mt-4 text-[17px] leading-[27px] ${light ? "text-white/90" : "text-charcoal"}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  );
};
