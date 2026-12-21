import type { ReactElement } from "react";
import type { Metadata } from "next";

import { LegalPageTemplate } from "@/components/sections/LegalPageTemplate";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { LEGAL_DOCUMENTS } from "@/lib/legal-data";

export const metadata: Metadata = {
  title: "Complaints Process",
  description:
    "Draft Complaints Process summary explaining how to raise a concern or complaint with Crowned Heritage.",
};

const ComplaintsPage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <LegalPageTemplate documentData={LEGAL_DOCUMENTS.complaints} />
    </SectionErrorBoundary>
  );
};

export default ComplaintsPage;
