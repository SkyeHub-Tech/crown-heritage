import type { ReactElement } from "react";
import type { Metadata } from "next";

import { LegalPageTemplate } from "@/components/sections/LegalPageTemplate";
import { SectionErrorBoundary } from "@/components/ui/SectionErrorBoundary";
import { LEGAL_DOCUMENTS } from "@/lib/legal-data";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description:
    "Draft Cookie Notice explaining essential technical browser storage on the Crowned Heritage website.",
};

const CookieNoticePage = (): ReactElement => {
  return (
    <SectionErrorBoundary>
      <LegalPageTemplate documentData={LEGAL_DOCUMENTS.cookieNotice} />
    </SectionErrorBoundary>
  );
};

export default CookieNoticePage;
