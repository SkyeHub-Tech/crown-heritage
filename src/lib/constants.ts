import { ROUTES } from "@/lib/routes";

export const BRAND = {
  NAME: "Crowned Heritage",
  SUBTITLE: "Children's residential care",
  TAGLINE: "Safe, loving homes for children and young people.",
  TRANSITION_MOTTO: "A home. A family. A brighter future.",
  OFSTED_NOTICE: "Crowned Heritage is currently applying for registration with Ofsted.",
  OFSTED_TOP_BAR:
    "Crowned Heritage is currently applying for registration with Ofsted. We are not yet accepting placements.",
  OFSTED_BADGE_TITLE: "Registration with Ofsted is in progress",
  LEGAL_LINE: "Crowned Heritage Ltd · Registered in England and Wales",
} as const;

export const CONTACT_PLACEHOLDERS = {
  PHONE_DISPLAY: "[Phone number]",
  PHONE_HREF: "tel:",
  GENERAL_EMAIL: "info@crownedheritage.co.uk",
  SAFEGUARDING_EMAIL: "info@crownedheritage.co.uk",
  COMPLAINTS_EMAIL: "info@crownedheritage.co.uk",
  CAREERS_EMAIL: "info@crownedheritage.co.uk",
  PRESS_EMAIL: "info@crownedheritage.co.uk",
  REGISTERED_OFFICE: "[Office address, not the home]",
  COMPANY_NUMBER: "[00000000]",
} as const;

/** Hero parallax: background drifts slower than scroll, content lifts and fades. */
export const HERO_PARALLAX = {
  BACKGROUND_SHIFT: "22%",
  BACKGROUND_SCALE_START: 1.04,
  BACKGROUND_SCALE_END: 1.12,
  CONTENT_SHIFT_PX: 60,
  CONTENT_FADE_END: 0.35,
  INLINE_IMAGE_SHIFT_PX: 40,
} as const;

export const TRANSITION_TIMINGS_MS = {
  EXIT: 200,
  OVERLAY: 250,
  ENTER: 400,
  TOTAL: 850,
} as const;

export const TRANSITION_TIMINGS_SEC = {
  EXIT: 0.2,
  OVERLAY: 0.25,
  ENTER: 0.4,
} as const;

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const STORAGE_KEYS = {
  ACCESS_TOKEN: "ch_access_token",
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const API_TIMEOUT_MS = 15000 as const;

export const QUERY_STALE_TIME_MS = 60000 as const;

export const ENQUIRY_SUBJECT_OPTIONS = [
  { value: "local-authority", label: "Local authority" },
  { value: "professional-partner", label: "Professional partner" },
  { value: "job-seeker", label: "Job seeker" },
  { value: "media", label: "Media" },
  { value: "other", label: "Other" },
] as const;

export const PRIMARY_NAV_ITEMS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Our approach", href: ROUTES.OUR_APPROACH },
  { label: "Careers", href: ROUTES.CAREERS },
  { label: "Newsletters", href: ROUTES.NEWSLETTERS },
] as const;

export const FOOTER_EXPLORE_ITEMS = [
  { label: "About", href: ROUTES.ABOUT },
  { label: "Our approach", href: ROUTES.OUR_APPROACH },
  { label: "Careers", href: ROUTES.CAREERS },
  { label: "Newsletters", href: ROUTES.NEWSLETTERS },
  { label: "Contact", href: ROUTES.CONTACT },
] as const;

export const LEGAL_NAV_ITEMS = [
  { label: "Privacy policy", href: ROUTES.PRIVACY_POLICY },
  { label: "Cookies", href: ROUTES.COOKIE_NOTICE },
  { label: "Accessibility", href: ROUTES.ACCESSIBILITY },
  { label: "Safeguarding", href: ROUTES.SAFEGUARDING },
  { label: "Complaints", href: ROUTES.COMPLAINTS },
] as const;
