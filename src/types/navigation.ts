import type { AppRoute } from "@/lib/routes";

export interface NavItem {
  readonly label: string;
  readonly href: AppRoute;
}

export interface BreadcrumbItem {
  readonly label: string;
  readonly href?: AppRoute | string;
}

export type TransitionPhase = "idle" | "exiting" | "overlay" | "entering";
