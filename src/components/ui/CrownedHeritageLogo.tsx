import type { ReactElement } from "react";
import Image from "next/image";

import logoFullColour from "@/images/svgs/crowned-heritage-side-by-side-full-colour.svg";
import logoOnPurple from "@/images/svgs/crowned-heritage-side-by-side-on-purple.svg";
import { BRAND } from "@/lib/constants";
import type { CrownedHeritageLogoProps } from "@/types/components";

export const CrownedHeritageLogo = ({
  variant = "light",
  compact = false,
  className = "",
}: CrownedHeritageLogoProps): ReactElement => {
  const logoSrc = variant === "light" ? logoOnPurple : logoFullColour;
  const sizeClass = compact
    ? "h-10 w-auto sm:h-11"
    : "h-11 w-auto sm:h-12 lg:h-[54px]";

  return (
    <span className={`inline-flex items-center select-none ${className}`.trim()}>
      <Image
        src={logoSrc}
        alt={BRAND.NAME}
        width={compact ? 118 : 142}
        height={compact ? 46 : 56}
        priority
        className={`${sizeClass} shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
      />
    </span>
  );
};
