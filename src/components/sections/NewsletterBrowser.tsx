"use client";

import type { ReactElement } from "react";
import { useState } from "react";

import { NewsletterCard } from "@/components/sections/NewsletterCard";
import { NEWSLETTER_CATEGORIES } from "@/lib/newsletter-data";
import type { NewsletterBrowserProps } from "@/types/components";
import type { NewsletterCategory } from "@/types/content";

type Filter = "All" | NewsletterCategory;

const FILTERS: readonly Filter[] = ["All", ...NEWSLETTER_CATEGORIES];

/** Category filter + grid + pager. The featured (latest) post is shown above, so it is skipped under "All". */
export const NewsletterBrowser = ({ posts }: NewsletterBrowserProps): ReactElement => {
  const [filter, setFilter] = useState<Filter>("All");

  const visible =
    filter === "All" ? posts.slice(1) : posts.filter((post) => post.category === filter);

  return (
    <>
      <div className="mt-14 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="t-h2 !text-[34px] !leading-[40px] lg:!text-[38px]">All newsletters</h2>
        <div role="group" aria-label="Filter newsletters by category" className="flex flex-wrap gap-2.5">
          {FILTERS.map((item) => {
            const active = item === filter;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(item)}
                className={`min-h-[40px] rounded-full border border-royal px-4 text-[14px] font-bold transition-colors ${
                  active ? "bg-royal text-white" : "bg-white text-royal hover:bg-lavender"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div aria-live="polite">
        {visible.length > 0 ? (
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => (
              <li key={post.slug}>
                <NewsletterCard post={post} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 rounded-card bg-lavender p-6 text-[16px] text-plum">
            There are no newsletters in this category yet. Please check back soon.
          </p>
        )}
      </div>

      <nav aria-label="Newsletter pages" className="mt-12 flex items-center justify-center gap-2.5">
        <span
          aria-current="page"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-royal text-[15px] font-bold text-white"
        >
          1
        </span>
        {[2, 3].map((page) => (
          <span
            key={page}
            aria-disabled="true"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-lavender-border bg-white text-[15px] font-bold text-royal/60"
          >
            {page}
          </span>
        ))}
        <span
          aria-disabled="true"
          className="flex h-11 items-center justify-center rounded-full border border-lavender-border bg-white px-5 text-[15px] font-bold text-royal/60"
        >
          Next <span aria-hidden="true">&nbsp;→</span>
        </span>
      </nav>
    </>
  );
};
