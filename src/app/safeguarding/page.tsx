import type { ReactElement } from "react";
import type { Metadata } from "next";

import { LegalPageTemplate } from "@/components/sections/LegalPageTemplate";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { LEGAL_DOCUMENTS } from "@/lib/legal-data";

export const metadata: Metadata = {
  title: "Safeguarding Policy Summary",
  description:
    "Draft Safeguarding Policy summary outlining Crowned Heritage's foundational commitment to keeping children and young people safe.",
};

const SafeguardingPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <LegalPageTemplate documentData={LEGAL_DOCUMENTS.safeguarding} />
    </SectionErrorBoundary>
  );
};

export default SafeguardingPage;
