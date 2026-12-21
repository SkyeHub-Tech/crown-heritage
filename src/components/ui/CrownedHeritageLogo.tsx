import type { ReactElement } from "react";

import { HeritageIcon } from "@/components/ui/HeritageIcon";
import { BRAND } from "@/lib/constants";
import type { CrownedHeritageLogoProps } from "@/types/components";

export const CrownedHeritageLogo = ({
  variant = "light",
  compact = false,
  className = "",
}: CrownedHeritageLogoProps): ReactElement => {
  const titleColor = variant === "light" ? "text-white" : "text-royal";

  return (
    <span
      className={`inline-flex items-center gap-3 select-none ${className}`.trim()}
    >
      <HeritageIcon
        name="crown"
        className={`shrink-0 text-gold ${compact ? "h-7 w-7" : "h-8 w-8"}`}
      />
      <span
        className={`font-serif font-semibold leading-none tracking-[0.01em] ${
          compact ? "text-[22px]" : "text-[26px]"
        } ${titleColor}`}
      >
        {BRAND.NAME}
      </span>
    </span>
  );
};
