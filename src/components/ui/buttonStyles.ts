export type ButtonVariant = "gold" | "purple" | "outline" | "outline-light";

const BASE =
  "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-7 text-[16px] leading-none transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  gold: "bg-gold font-bold text-plum hover:bg-gold-light",
  purple: "bg-royal font-bold text-white hover:bg-plum",
  outline:
    "border border-royal bg-transparent font-bold text-royal hover:bg-lavender",
  "outline-light":
    "border border-white bg-transparent font-bold text-white hover:bg-white/10",
};

export const buttonClasses = (
  variant: ButtonVariant,
  className = "",
): string => `${BASE} ${VARIANTS[variant]} ${className}`.trim();
