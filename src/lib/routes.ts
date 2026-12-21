export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  OUR_APPROACH: "/our-approach",
  CAREERS: "/careers",
  NEWSLETTERS: "/newsletters",
  CONTACT: "/contact",
  PRIVACY_POLICY: "/privacy-policy",
  COOKIE_NOTICE: "/cookie-notice",
  ACCESSIBILITY: "/accessibility",
  SAFEGUARDING: "/safeguarding",
  COMPLAINTS: "/complaints",
} as const;

export const API_ENDPOINTS = {
  ENQUIRIES: "/api/enquiries",
  NEWSLETTER: "/api/newsletter",
  AUTH_REFRESH: "/api/auth/refresh",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
