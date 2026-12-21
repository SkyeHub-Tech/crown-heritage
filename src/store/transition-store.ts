import { create } from "zustand";

import type { TransitionPhase } from "@/types/navigation";

interface TransitionStoreState {
  readonly phase: TransitionPhase;
  readonly pendingHref: string | null;
  readonly setPhase: (phase: TransitionPhase) => void;
  readonly startTransitionTo: (href: string) => void;
  readonly completeTransition: () => void;
}

export const useTransitionStore = create<TransitionStoreState>((set) => ({
  phase: "idle",
  pendingHref: null,
  setPhase: (phase: TransitionPhase): void => set({ phase }),
  startTransitionTo: (href: string): void =>
    set({
      phase: "exiting",
      pendingHref: href,
    }),
  completeTransition: (): void =>
    set({
      phase: "idle",
      pendingHref: null,
    }),
}));
