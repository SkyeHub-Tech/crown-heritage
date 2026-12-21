import type { ReactElement } from "react";
import type { Metadata } from "next";

import { LegalPageTemplate } from "@/components/sections/LegalPageTemplate";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { LEGAL_DOCUMENTS } from "@/lib/legal-data";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "Crowned Heritage commitment to WCAG 2.2 Level AA digital accessibility, keyboard navigation and reduced-motion support.",
};

const AccessibilityPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <LegalPageTemplate documentData={LEGAL_DOCUMENTS.accessibility} />
    </SectionErrorBoundary>
  );
};

export default AccessibilityPage;
