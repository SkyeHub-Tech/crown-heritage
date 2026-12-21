import { create } from "zustand";

interface UiStoreState {
  readonly isMobileMenuOpen: boolean;
  readonly openMobileMenu: () => void;
  readonly closeMobileMenu: () => void;
  readonly toggleMobileMenu: () => void;
}

export const useUiStore = create<UiStoreState>((set) => ({
  isMobileMenuOpen: false,
  openMobileMenu: (): void => set({ isMobileMenuOpen: true }),
  closeMobileMenu: (): void => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: (): void =>
    set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));
