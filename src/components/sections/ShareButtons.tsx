"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { Link2, Mail } from "lucide-react";

interface ShareButtonsProps {
  readonly title: string;
}

const circle =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-lavender-border bg-white text-[13px] font-bold text-royal transition-colors hover:border-gold";

export const ShareButtons = ({ title }: ShareButtonsProps): ReactElement => {
  const [copied, setCopied] = useState(false);

  const currentUrl = (): string => window.location.href;

  const copyLink = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex items-center gap-2.5">
      <span className="mr-1 text-[14px] text-charcoal-subtle">Share</span>
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          window.open(
            `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl())}`,
            "_blank",
            "noopener,noreferrer",
          );
        }}
        aria-label="Share on LinkedIn (opens in a new tab)"
        className={circle}
      >
        in
      </a>
      <a
        href="#"
        onClick={(event) => {
          event.preventDefault();
          window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(currentUrl())}`;
        }}
        aria-label="Share by email"
        className={circle}
      >
        <Mail aria-hidden="true" className="h-4 w-4" />
      </a>
      <button type="button" onClick={copyLink} aria-label="Copy link" className={circle}>
        <Link2 aria-hidden="true" className="h-4 w-4" />
      </button>
      <span role="status" aria-live="polite" className="text-[13px] text-royal">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
};
