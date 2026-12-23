"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

import type {
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState,
} from "@/types/components";

export class SectionErrorBoundary extends Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  public constructor(props: SectionErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(): SectionErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error("Section render boundary caught error:", error.message, errorInfo.componentStack);
  }

  private readonly handleReset = (): void => {
    this.setState({ hasError: false });
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="mx-auto my-8 max-w-2xl rounded-2xl border border-lavender-border bg-ivory p-6 text-center shadow-card"
        >
          <p className="font-serif text-lg font-medium text-royal">
            {this.props.fallbackTitle ?? "This section could not be displayed right now."}
          </p>
          <p className="mt-2 text-sm text-charcoal-muted">
            Please try refreshing the section or reloading the page.
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 inline-flex items-center rounded-full bg-royal px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-royal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
