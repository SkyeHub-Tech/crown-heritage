import type { StaticImageData } from "next/image";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import type { AppRoute } from "@/lib/routes";
import type {
  ApproachPillar,
  AudienceLink,
  CareerBenefit,
  CareerRoleItem,
  DailyRoutineStep,
  HeritageIconName,
  LeadershipProfile,
  LegalDocumentData,
  NewsletterPost,
  NumberedPoint,
  PromiseItem,
  ValueItem,
} from "@/types/content";
import type { EnquirySubjectValue } from "@/types/enquiry";

export interface CrownedHeritageLogoProps {
  readonly variant?: "light" | "dark";
  readonly compact?: boolean;
  readonly className?: string;
}

export interface HeritageIconProps {
  readonly name: HeritageIconName;
  readonly className?: string;
}

export interface TransitionLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  readonly href: AppRoute | string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly onNavigateStart?: () => void;
}

export interface HeritageButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: "gold" | "outline" | "outline-light" | "purple";
  readonly showArrow?: boolean;
  readonly children: ReactNode;
}

export interface HeritageLinkButtonProps {
  readonly href: AppRoute | string;
  readonly variant?: "gold" | "outline" | "outline-light" | "purple" | "inline";
  readonly showArrow?: boolean;
  readonly children: ReactNode;
  readonly className?: string;
}

export interface PageHeroProps {
  readonly title: string;
  readonly description: string;
  readonly imageSrc?: StaticImageData | string;
  readonly imageAlt?: string;
  readonly eyebrow?: string;
  readonly variant?: "lavender" | "purple";
  readonly primaryCta?: {
    readonly label: string;
    readonly href: AppRoute | string;
  };
  readonly secondaryCta?: {
    readonly label: string;
    readonly href: AppRoute | string;
  };
  readonly isHomeHero?: boolean;
}

export interface HeroParallaxLayerProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** background: slow drift + zoom; content: lift + fade; inline: small framed-image drift */
  readonly mode: "background" | "content" | "inline";
}

export interface SectionHeadingProps {
  readonly title: string;
  readonly eyebrow?: string;
  readonly subtitle?: string;
  readonly align?: "left" | "center";
  readonly showCrownDivider?: boolean;
  readonly light?: boolean;
}

export interface ParallaxImageFrameProps {
  readonly src: StaticImageData | string;
  readonly alt: string;
  readonly aspectClassName?: string;
  readonly priority?: boolean;
  readonly parallaxOffset?: number;
  readonly className?: string;
}

export interface ValuesGridProps {
  readonly values: readonly ValueItem[];
  readonly title?: string;
  readonly subtitle?: string;
}

export interface PromiseSectionProps {
  readonly promises: readonly PromiseItem[];
  readonly imageLabel: string;
  readonly imageSrc?: StaticImageData | string;
}

export interface ApproachBandProps {
  readonly points: readonly NumberedPoint[];
}

export interface AudienceLinkCardsProps {
  readonly links: readonly AudienceLink[];
}

export interface NewsletterCardProps {
  readonly post: NewsletterPost;
}

export interface NewsletterBrowserProps {
  readonly posts: readonly NewsletterPost[];
}

export interface NewsletterTeaserProps {
  readonly posts: readonly NewsletterPost[];
}

export interface DayInHomeTimelineProps {
  readonly steps: readonly DailyRoutineStep[];
}

export interface ApproachPillarsListProps {
  readonly pillars: readonly ApproachPillar[];
  readonly images?: Readonly<Record<string, StaticImageData>>;
}

export interface LeadershipGridProps {
  readonly profiles: readonly LeadershipProfile[];
}

export interface CareerBenefitsListProps {
  readonly benefits: readonly CareerBenefit[];
}

export interface CareerRolesSectionProps {
  readonly roles: readonly CareerRoleItem[];
}

export interface CtaBannerProps {
  readonly title: string;
  readonly description?: string;
  readonly ctaLabel: string;
  readonly ctaHref: AppRoute | string;
  readonly variant?: "band" | "card";
}

export interface RevealSectionProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly direction?: "up" | "left" | "right" | "none";
}

export interface LegalPageTemplateProps {
  readonly documentData: LegalDocumentData;
}

export interface ContactEnquiryFormProps {
  readonly defaultSubject?: EnquirySubjectValue;
}

export interface SectionErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallbackTitle?: string;
}

export interface SectionErrorBoundaryState {
  readonly hasError: boolean;
}
