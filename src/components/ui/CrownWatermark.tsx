import type { ReactElement } from "react";

interface CrownWatermarkProps {
  readonly className?: string;
  readonly stroke?: string;
}

/** Large decorative outline crown used behind careers hero and CTA bands. */
export const CrownWatermark = ({
  className = "",
  stroke = "currentColor",
}: CrownWatermarkProps): ReactElement => (
  <svg
    viewBox="0 0 280 150"
    fill="none"
    stroke={stroke}
    strokeWidth="6"
    strokeLinejoin="round"
    strokeLinecap="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M10 112L2 48L72 88L140 8L208 88L278 48L270 112H10Z" />
    <path d="M30 140H250" />
  </svg>
);
