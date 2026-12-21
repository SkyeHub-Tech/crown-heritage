import type { ReactElement } from "react";
import type { Metadata } from "next";

import { LegalPageTemplate } from "@/components/sections/LegalPageTemplate";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { LEGAL_DOCUMENTS } from "@/lib/legal-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft UK GDPR Privacy Policy summary for Crowned Heritage public website enquiries.",
};

const PrivacyPolicyPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <LegalPageTemplate documentData={LEGAL_DOCUMENTS.privacyPolicy} />
    </SectionErrorBoundary>
  );
};

export default PrivacyPolicyPage;
