import type { ReactElement } from "react";

import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { ROUTES } from "@/lib/routes";
import type { NewsletterCardProps } from "@/types/components";

export const NewsletterCard = ({ post }: NewsletterCardProps): ReactElement => {
  return (
    <TransitionLink
      href={`${ROUTES.NEWSLETTERS}/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-card border border-lavender-border bg-white transition-colors hover:border-gold"
    >
      <PhotoPlaceholder label={post.photoLabel} src={post.image} className="h-[180px] lg:h-[210px]" />
      <span className="flex flex-1 flex-col p-6">
        <span className="flex items-center gap-3">
          <span className="rounded-full bg-lavender px-3 py-1 text-[12px] font-bold leading-4 text-plum">
            {post.category}
          </span>
          <span className="text-[13px] leading-5 text-charcoal-subtle">{post.date}</span>
        </span>
        <span className="mt-4 font-serif text-[24px] font-medium leading-[30px] text-plum">
          {post.title}
        </span>
        <span className="mt-3 text-[15px] leading-6 text-charcoal">{post.excerpt}</span>
        <span className="mt-auto pt-6 text-[15px] font-bold text-royal">
          Read the full story <span aria-hidden="true">→</span>
        </span>
      </span>
    </TransitionLink>
  );
};
