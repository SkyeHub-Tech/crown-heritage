import type { ReactElement } from "react";

import { TransitionLink } from "@/components/ui/TransitionLink";
import type { BreadcrumbBarProps } from "@/types/components";

export const BreadcrumbBar = ({
  items,
  className = "",
}: BreadcrumbBarProps): ReactElement => {
  return (
    <nav aria-label="Breadcrumb" className={`text-[13px] leading-5 text-royal ${className}`.trim()}>
      <ol className="flex flex-wrap items-center gap-x-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1">
              {item.href && !isLast ? (
                <TransitionLink href={item.href} className="underline underline-offset-2">
                  {item.label}
                </TransitionLink>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
              {!isLast ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
