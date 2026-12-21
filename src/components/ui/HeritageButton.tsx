import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";

import { buttonClasses } from "@/components/ui/buttonStyles";
import type { HeritageButtonProps } from "@/types/components";

export const HeritageButton = ({
  variant = "gold",
  showArrow = false,
  children,
  className = "",
  type = "button",
  ...rest
}: HeritageButtonProps): ReactElement => {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...rest}>
      <span>{children}</span>
      {showArrow ? <ArrowRight aria-hidden="true" className="h-4 w-4" /> : null}
    </button>
  );
};
