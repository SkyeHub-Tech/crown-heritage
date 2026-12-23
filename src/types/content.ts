import type { StaticImageData } from "next/image";

import type { AppRoute } from "@/lib/routes";

export type HeritageIconName =
  | "crown"
  | "shield-check"
  | "dignity-crown"
  | "belonging-family"
  | "stability-shield"
  | "ambition-chart"
  | "target-mission"
  | "eye-vision"
  | "map-pin"
  | "care-hands"
  | "sunrise"
  | "graduation"
  | "utensils-skills"
  | "heart-wellbeing"
  | "moon-evening"
  | "open-book"
  | "family-circle"
  | "home-independence"
  | "users-age"
  | "sprout-growth"
  | "team-support"
  | "heart-culture"
  | "mail-envelope"
  | "phone-call"
  | "message-complaint"
  | "scales-legal";

export interface ValueItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly practice: string;
  readonly icon: HeritageIconName;
}

export type RegistrationStepStatus = "complete" | "in-progress" | "next" | "upcoming";

export interface RegistrationStep {
  readonly id: string;
  readonly label: string;
  readonly status: RegistrationStepStatus;
  readonly statusLabel: string;
}

export interface PromiseItem {
  readonly id: string;
  readonly lead: string;
  readonly detail: string;
}

export interface NumberedPoint {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface AudienceLink {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly linkLabel: string;
  readonly href: string;
}

export interface LeadershipProfile {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly photoLabel: string;
  readonly bio: string;
}

export interface PaceItem {
  readonly id: string;
  readonly letter: string;
  readonly title: string;
  readonly description: string;
}

export interface DailyRoutineStep {
  readonly id: string;
  readonly timeOfDay: string;
  readonly title: string;
  readonly summary: string;
}

export interface ApproachPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly tags: readonly string[];
}

export interface GlanceItem {
  readonly label: string;
  readonly value: string;
}

export interface CareerBenefit {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface CareerRoleItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly requirements: string;
}

export type NewsletterCategory =
  | "Updates"
  | "Our home"
  | "Our approach"
  | "Careers"
  | "Community"
  | "Team";

export type NewsletterBlock =
  | { readonly type: "p"; readonly text: string }
  | { readonly type: "h2"; readonly text: string }
  | { readonly type: "quote"; readonly text: string }
  | { readonly type: "list"; readonly items: readonly string[] }
  | { readonly type: "links"; readonly before: string; readonly middle: string; readonly after: string };

export interface NewsletterPost {
  readonly slug: string;
  readonly category: NewsletterCategory;
  readonly date: string;
  readonly readTime: string;
  readonly title: string;
  readonly excerpt: string;
  readonly photoLabel: string;
  readonly image: StaticImageData;
  readonly author: string;
  readonly caption: string;
  readonly body: readonly NewsletterBlock[];
}

export interface LegalSection {
  readonly id: string;
  readonly heading: string;
  readonly paragraphs: readonly string[];
  readonly bulletPoints?: readonly string[];
}

export interface LegalDocumentData {
  readonly slug: AppRoute;
  readonly title: string;
  readonly subtitle: string;
  readonly statusLabel: string;
  readonly lastReviewedLabel: string;
  readonly summaryNotice: string;
  readonly sections: readonly LegalSection[];
}
