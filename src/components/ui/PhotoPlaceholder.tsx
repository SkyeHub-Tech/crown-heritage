import type { ReactElement } from "react";
import Image, { type StaticImageData } from "next/image";

interface PhotoPlaceholderProps {
  readonly label: string;
  readonly className?: string;
  readonly tone?: "light" | "mid";
  readonly src?: StaticImageData | string;
  readonly sizes?: string;
}

/**
 * Lavender photo slot from the design. Shows the real image when `src` is set,
 * otherwise a labelled placeholder that is hidden from assistive tech.
 */
export const PhotoPlaceholder = ({
  label,
  className = "",
  tone = "light",
  src,
  sizes = "(min-width: 1024px) 40vw, 100vw",
}: PhotoPlaceholderProps): ReactElement => {
  const bg = tone === "mid" ? "bg-lavender-mid" : "bg-lavender";
  if (src) {
    return (
      <div className={`relative overflow-hidden ${bg} ${className}`.trim()}>
        <Image src={src} alt={label} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center px-4 text-center text-[13px] leading-5 text-royal ${bg} ${className}`.trim()}
    >
      <span aria-hidden="true">{label}</span>
    </div>
  );
};
