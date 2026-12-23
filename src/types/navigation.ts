import type { AppRoute } from "@/lib/routes";

export interface NavItem {
  readonly label: string;
  readonly href: AppRoute;
}

export type TransitionPhase = "idle" | "exiting" | "overlay" | "entering";
