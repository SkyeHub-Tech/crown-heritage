import { CONTACT_PLACEHOLDERS } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import type { LegalDocumentData } from "@/types/content";

export const LEGAL_DOCUMENTS: Readonly<Record<string, LegalDocumentData>> = {
  privacyPolicy: {
    slug: ROUTES.PRIVACY_POLICY,
    title: "Privacy Policy",
    subtitle: "How we collect, use and protect personal data under UK GDPR and the Data Protection Act 2018.",
    statusLabel: "Draft Policy — Subject to Legal & Organisational Approval",
    lastReviewedLabel: "Pre-Registration Draft [Placeholder Date]",
    summaryNotice:
      "This Privacy Policy is a pre-registration draft prepared for the Crowned Heritage public website. Company registration numbers, ICO registration details and Data Protection Officer contact particulars remain clearly marked placeholders pending formal sign-off.",
    sections: [
      {
        id: "controller-details",
        heading: "1. Data Controller Information",
        paragraphs: [
          "Crowned Heritage [Placeholder: Legal Entity Name & Companies House Number Pending Confirmation] acts as the data controller for personal information submitted through this public website.",
          `Registered Office: ${CONTACT_PLACEHOLDERS.REGISTERED_OFFICE}. ICO Registration Reference: [Placeholder: Pending Confirmation]. General privacy queries may be directed to ${CONTACT_PLACEHOLDERS.GENERAL_EMAIL}.`,
        ],
      },
      {
        id: "information-collected",
        heading: "2. Personal Data Collected via This Website",
        paragraphs: [
          "This website is designed strictly for general organisational enquiries, professional partnership dialogue and career interest expressions. It must not be used to transmit child referrals, placement files or special-category child data.",
        ],
        bulletPoints: [
          "Contact particulars voluntarily submitted via our enquiry form (full name, email address, organisation name, subject and message content).",
          "Technical and security metadata (anonymised IP logs, browser user-agent and timestamp) processed solely to maintain website security and prevent automated abuse.",
          "Essential preference records where required for accessibility or cookie consent choices.",
        ],
      },
      {
        id: "lawful-basis",
        heading: "3. Lawful Basis & Purpose of Processing",
        paragraphs: [
          "Under UK GDPR Article 6(1), we process website enquiry data on the basis of legitimate interests (responding to professional, community or career interest correspondence) and, where applicable, pre-contractual steps requested by prospective staff.",
          "We never sell, rent or trade personal information to third parties for marketing purposes.",
        ],
      },
      {
        id: "retention-rights",
        heading: "4. Data Retention & Your UK GDPR Rights",
        paragraphs: [
          "General website correspondence is retained only for as long as necessary to address the enquiry and maintain an accurate audit record, in line with our draft Data Retention Schedule [Placeholder: Retention Period Subject to Final Policy Sign-Off].",
          "Individuals hold rights of access, rectification, erasure, restriction, portability and objection under UK data protection law, alongside the right to lodge a concern with the Information Commissioner's Office (ICO).",
        ],
      },
    ],
  },
  cookieNotice: {
    slug: ROUTES.COOKIE_NOTICE,
    title: "Cookie Notice",
    subtitle: "How this website uses minimal technical storage and respects visitor privacy preferences.",
    statusLabel: "Draft Notice — Subject to Organisational Approval",
    lastReviewedLabel: "Pre-Registration Draft [Placeholder Date]",
    summaryNotice:
      "This Cookie Notice outlines how browser storage and cookies operate on the Crowned Heritage website. We do not deploy invasive behavioural advertising trackers on this site.",
    sections: [
      {
        id: "what-are-cookies",
        heading: "1. What Are Cookies?",
        paragraphs: [
          "Cookies are small text files stored by your web browser when you visit a website. They help ensure pages render reliably, maintain security protections and remember accessibility preferences.",
        ],
      },
      {
        id: "cookies-we-use",
        heading: "2. Categories of Cookies Used",
        paragraphs: [
          "Crowned Heritage follows a privacy-by-default approach on our public website:",
        ],
        bulletPoints: [
          "Strictly Necessary Technical Cookies: Required for core page delivery, form submission security and session integrity. These do not track browsing across external sites.",
          "Analytics & Third-Party Marketing Cookies: Not active by default. Should privacy-respecting analytics ever be introduced in future, explicit opt-in consent controls will be presented beforehand.",
        ],
      },
      {
        id: "managing-cookies",
        heading: "3. Managing Browser Preferences",
        paragraphs: [
          "You can review, block or clear cookies at any time using your browser's privacy settings. Blocking strictly necessary cookies will not restrict access to reading our public information pages.",
        ],
      },
    ],
  },
  accessibility: {
    slug: ROUTES.ACCESSIBILITY,
    title: "Accessibility Statement",
    subtitle: "Our commitment to an inclusive, readable and keyboard-accessible website aligned with WCAG 2.2 AA.",
    statusLabel: "Draft Statement — Subject to Ongoing Accessibility Review",
    lastReviewedLabel: "Pre-Registration Draft [Placeholder Date]",
    summaryNotice:
      "Crowned Heritage is committed to ensuring local authority professionals, families, prospective colleagues and community members can access our digital information without barriers.",
    sections: [
      {
        id: "standards-target",
        heading: "1. Conformance Target (WCAG 2.2 Level AA)",
        paragraphs: [
          "This website has been engineered with the Web Content Accessibility Guidelines (WCAG) 2.2 Level AA as our design and technical benchmark.",
        ],
        bulletPoints: [
          "High-contrast editorial colour pairings between Royal Purple (#4B2A68), Charcoal (#282828) and Warm Ivory (#FAF7F2).",
          "Full keyboard navigation support, visible gold focus rings, skip-to-content bypass link and Escape-key dismissal for mobile drawers.",
          "Automatic respect for operating-system reduced-motion settings (prefers-reduced-motion) across scroll reveals, parallax imagery and page transitions.",
          "Semantic HTML landmarks, descriptive image alt text and accessible form error announcements.",
        ],
      },
      {
        id: "feedback-assistance",
        heading: "2. Requesting Alternative Formats or Reporting Barriers",
        paragraphs: [
          `If you encounter any accessibility difficulty or require information in an alternative format (such as large print or plain-text summary), please contact ${CONTACT_PLACEHOLDERS.GENERAL_EMAIL} or call ${CONTACT_PLACEHOLDERS.PHONE_DISPLAY}.`,
        ],
      },
    ],
  },
  safeguarding: {
    slug: ROUTES.SAFEGUARDING,
    title: "Safeguarding Policy Summary",
    subtitle: "Our foundational commitment to protecting the safety, dignity and welfare of children and young people.",
    statusLabel: "Draft Summary — Full Policy Subject to Ofsted Registration Review",
    lastReviewedLabel: "Pre-Registration Draft [Placeholder Date]",
    summaryNotice:
      "Crowned Heritage is currently applying for registration with Ofsted. Our full Safeguarding & Child Protection Policy is maintained as a comprehensive statutory document aligned with Working Together to Safeguard Children, the Children Act 1989 and the Children's Homes (England) Regulations 2015.",
    sections: [
      {
        id: "immediate-safety",
        heading: "1. Immediate Safeguarding Concerns",
        paragraphs: [
          "If you believe a child or young person is at immediate risk of harm, call emergency services on 999 immediately, or contact the relevant local authority Multi-Agency Safeguarding Hub (MASH) / Children's Social Care emergency duty team.",
          `For non-emergency safeguarding correspondence directed to Crowned Heritage, contact our Designated Safeguarding Lead inbox at ${CONTACT_PLACEHOLDERS.SAFEGUARDING_EMAIL} [Placeholder]. Do not submit confidential child details via general website forms.`,
        ],
      },
      {
        id: "core-principles",
        heading: "2. Core Safeguarding Principles",
        paragraphs: [
          "Safeguarding is everyone's primary responsibility across Crowned Heritage. Every proposed policy, recruitment decision and daily routine is designed around child safety:",
        ],
        bulletPoints: [
          "Rigorous Safer Recruitment: Enhanced DBS checks with barred-list verification, full employment history scrutiny with every gap explored, verified references and values-based safeguarding interviews prior to any appointment.",
          "Mandatory Training & Supervision: Comprehensive safeguarding, child exploitation awareness, online safety, missing-from-care protocols and whistleblowing induction for every team member.",
          "Transparent Multi-Agency Partnership: Prompt, open reporting and collaboration with Local Authority Designated Officers (LADO), placing social workers, police and Ofsted.",
          "Digital & Public Anonymity: Strict prohibition against publishing identifiable images, names, school details or residential home exteriors of any child or young person.",
        ],
      },
    ],
  },
  complaints: {
    slug: ROUTES.COMPLAINTS,
    title: "Complaints Process",
    subtitle: "How to raise a concern, representation or complaint and what you can expect from us.",
    statusLabel: "Draft Procedure Summary — Subject to Organisational Approval",
    lastReviewedLabel: "Pre-Registration Draft [Placeholder Date]",
    summaryNotice:
      "We view representations, concerns and complaints constructively. Clear, accessible routes for raising concerns — especially for young people, families, neighbours and professional partners — are central to accountable residential care.",
    sections: [
      {
        id: "how-to-complain",
        heading: "1. Raising a Concern or Complaint",
        paragraphs: [
          `Concerns or formal complaints may be submitted in writing to ${CONTACT_PLACEHOLDERS.COMPLAINTS_EMAIL} [Placeholder] or by telephone on ${CONTACT_PLACEHOLDERS.PHONE_DISPLAY}.`,
          "Once operational following Ofsted registration, young people living in the home will also be provided with a child-friendly complaints guide, independent advocacy contact details and direct access to the Children's Commissioner Help at Hand service.",
        ],
      },
      {
        id: "stages-timescales",
        heading: "2. Proposed Handling Stages (Draft Framework)",
        paragraphs: [
          "Our draft Complaints Policy aligns with Regulation 39 of the Children's Homes (England) Regulations 2015:",
        ],
        bulletPoints: [
          "Stage 1 — Prompt Acknowledgement & Informal Resolution: Written acknowledgement within [Placeholder: e.g. 3 working days], aiming to resolve straightforward matters swiftly and respectfully.",
          "Stage 2 — Formal Investigation: Where formal review is requested or required, an appointed senior lead investigates thoroughly and provides a written response within [Placeholder: e.g. 20 working days, up to statutory maximums].",
          "External Escalation: Complainants retain the right at any point to contact the placing local authority or Ofsted directly (Ofsted enquiries: 0300 123 1231 / enquiries@ofsted.gov.uk). Note: Crowned Heritage is currently applying for registration with Ofsted.",
        ],
      },
    ],
  },
} as const;
