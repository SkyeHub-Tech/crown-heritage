import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";

import { buttonClasses } from "@/components/ui/buttonStyles";
import { TransitionLink } from "@/components/ui/TransitionLink";
import type { HeritageLinkButtonProps } from "@/types/components";

export const HeritageLinkButton = ({
  href,
  variant = "gold",
  showArrow = false,
  children,
  className = "",
}: HeritageLinkButtonProps): ReactElement => {
  if (variant === "inline") {
    return (
      <TransitionLink
        href={href}
        className={`inline-flex items-center gap-1.5 border-b-2 border-gold pb-0.5 text-[16px] font-bold text-royal transition-colors hover:text-plum ${className}`.trim()}
      >
        <span>{children}</span>
        {showArrow ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
      </TransitionLink>
    );
  }

  return (
    <TransitionLink href={href} className={buttonClasses(variant, className)}>
      <span>{children}</span>
      {showArrow ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
    </TransitionLink>
  );
};
