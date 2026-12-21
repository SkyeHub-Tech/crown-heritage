import type { ReactElement } from "react";

import type { HeritageIconProps } from "@/types/components";

export const HeritageIcon = ({
  name,
  className = "h-7 w-7",
}: HeritageIconProps): ReactElement => {
  switch (name) {
    case "crown":
    case "dignity-crown":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M5 23L3.5 10.5L11 16L16 7.5L21 16L28.5 10.5L27 23H5Z" />
          <path d="M5 26.5H27" />
          <circle cx="3.5" cy="9" r="1.2" fill="currentColor" />
          <circle cx="16" cy="6" r="1.4" fill="currentColor" />
          <circle cx="28.5" cy="9" r="1.2" fill="currentColor" />
        </svg>
      );

    case "shield-check":
    case "stability-shield":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 3.5L6 7.8V15.2C6 21.8 10.3 26.8 16 28.8C21.7 26.8 26 21.8 26 15.2V7.8L16 3.5Z" />
          <path d="M11.8 16.2L14.7 19.1L20.5 13.3" />
        </svg>
      );

    case "belonging-family":
    case "family-circle":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="11" cy="10.5" r="2.6" />
          <circle cx="21" cy="10.5" r="2.6" />
          <circle cx="16" cy="13.5" r="2.2" />
          <path d="M5.5 23.5C5.5 19.8 8 17.5 11 17.5C12.3 17.5 13.5 18 14.3 18.8" />
          <path d="M26.5 23.5C26.5 19.8 24 17.5 21 17.5C19.7 17.5 18.5 18 17.7 18.8" />
          <path d="M11.8 25C12.2 21.8 13.9 20 16 20C18.1 20 19.8 21.8 20.2 25" />
        </svg>
      );

    case "ambition-chart":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M5 26.5H27" />
          <rect x="7.5" y="18.5" width="3.8" height="8" rx="0.8" />
          <rect x="14.1" y="14.5" width="3.8" height="12" rx="0.8" />
          <rect x="20.7" y="10" width="3.8" height="16.5" rx="0.8" />
          <path d="M7.5 13.5L15.2 8.2L22.8 5" />
          <path d="M19.8 4.6H23.2V8" />
        </svg>
      );

    case "target-mission":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="16" cy="16" r="11" />
          <circle cx="16" cy="16" r="6.5" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" />
          <path d="M22.5 9.5L27 5" />
          <path d="M23.8 5H27V8.2" />
        </svg>
      );

    case "eye-vision":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M3.5 16C6.4 10.5 10.8 7.8 16 7.8C21.2 7.8 25.6 10.5 28.5 16C25.6 21.5 21.2 24.2 16 24.2C10.8 24.2 6.4 21.5 3.5 16Z" />
          <circle cx="16" cy="16" r="4" />
          <circle cx="16" cy="16" r="1.4" fill="currentColor" />
        </svg>
      );

    case "map-pin":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 28C16 28 24.5 20.4 24.5 13.2C24.5 8.4 20.7 4.5 16 4.5C11.3 4.5 7.5 8.4 7.5 13.2C7.5 20.4 16 28 16 28Z" />
          <circle cx="16" cy="13" r="3.2" />
        </svg>
      );

    case "care-hands":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 17.5C16 17.5 10.5 13.8 10.5 10C10.5 7.9 12.1 6.4 14 6.4C15.1 6.4 15.7 7 16 7.7C16.3 7 16.9 6.4 18 6.4C19.9 6.4 21.5 7.9 21.5 10C21.5 13.8 16 17.5 16 17.5Z" />
          <path d="M5 21.5L11.5 24.2C14.2 25.3 17.4 25.3 20.2 24.1L27 21.2" />
          <path d="M7.5 18.5L13.5 20.5H19.5" />
        </svg>
      );

    case "sunrise":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M4 23.5H28" />
          <path d="M8.5 23.5C8.5 19.4 11.9 16 16 16C20.1 16 23.5 19.4 23.5 23.5" />
          <path d="M16 7.5V11" />
          <path d="M8.2 12.2L10.6 14.6" />
          <path d="M23.8 12.2L21.4 14.6" />
          <path d="M8 27H24" />
        </svg>
      );

    case "graduation":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M3.5 13L16 7L28.5 13L16 19L3.5 13Z" />
          <path d="M8.5 15.6V21.8C8.5 23.8 11.9 25.5 16 25.5C20.1 25.5 23.5 23.8 23.5 21.8V15.6" />
          <path d="M28.5 13V21" />
        </svg>
      );

    case "utensils-skills":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M10 6V14C10 15.7 11.3 17 13 17V26" />
          <path d="M13 6V12" />
          <path d="M16 6V14C16 15.7 14.7 17 13 17" />
          <path d="M21.5 6C19.6 8.5 19.5 14.5 21.5 17V26" />
        </svg>
      );

    case "heart-wellbeing":
    case "heart-culture":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 26.5C16 26.5 5.5 19.8 5.5 12.2C5.5 8.6 8.3 6 11.7 6C13.8 6 15.3 7.1 16 8.4C16.7 7.1 18.2 6 20.3 6C23.7 6 26.5 8.6 26.5 12.2C26.5 19.8 16 26.5 16 26.5Z" />
        </svg>
      );

    case "moon-evening":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M24.8 19.6C23.4 20.2 21.8 20.5 20.2 20.5C13.9 20.5 8.8 15.4 8.8 9.1C8.8 7.6 9.1 6.2 9.6 4.9C6.5 6.6 4.5 9.9 4.5 13.8C4.5 20.4 9.9 25.8 16.5 25.8C20.3 25.8 23.5 23.4 24.8 19.6Z" />
          <path d="M22 7.5V10.5" />
          <path d="M20.5 9H23.5" />
        </svg>
      );

    case "open-book":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 8.5C13.6 7 10.2 6.5 5 7V24C10.2 23.5 13.6 24 16 25.5C18.4 24 21.8 23.5 27 24V7C21.8 6.5 18.4 7 16 8.5Z" />
          <path d="M16 8.5V25.5" />
        </svg>
      );

    case "home-independence":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M4.5 14.5L16 5.5L27.5 14.5" />
          <path d="M7.5 12.5V26H24.5V12.5" />
          <path d="M13.5 26V18.5H18.5V26" />
        </svg>
      );

    case "users-age":
    case "team-support":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="11" r="3.5" />
          <circle cx="21.5" cy="12" r="2.8" />
          <path d="M5.5 25C5.5 20.9 8.4 18.2 12 18.2C15.6 18.2 18.5 20.9 18.5 25" />
          <path d="M19.5 18.8C22.8 18.8 25.8 21 26.2 25" />
        </svg>
      );

    case "sprout-growth":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 27V14" />
          <path d="M16 18C10.5 18 7 14.2 7 8.5C12.5 8.5 16 12 16 18Z" />
          <path d="M16 15C20.8 15 24.5 11.5 24.5 6.5C19.5 6.5 16 9.8 16 15Z" />
          <path d="M10 27H22" />
        </svg>
      );

    case "mail-envelope":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="4.5" y="7.5" width="23" height="17" rx="2.2" />
          <path d="M5.5 9L16 17.2L26.5 9" />
        </svg>
      );

    case "phone-call":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M8.5 5.5H12.5L14.3 10.3L11.8 12.2C13.1 15.2 15.5 17.6 18.5 18.9L20.4 16.4L25.2 18.2V22.2C25.2 23.9 23.8 25.2 22.1 25.2C13.2 24.6 6.1 17.5 5.5 8.6C5.5 6.9 6.8 5.5 8.5 5.5Z" />
        </svg>
      );

    case "message-complaint":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M6 7.5H26C27.1 7.5 28 8.4 28 9.5V20.5C28 21.6 27.1 22.5 26 22.5H13L7 27V22.5H6C4.9 22.5 4 21.6 4 20.5V9.5C4 8.4 4.9 7.5 6 7.5Z" />
          <path d="M10.5 13.5H21.5" />
          <path d="M10.5 17.5H17.5" />
        </svg>
      );

    case "scales-legal":
      return (
        <svg
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 5.5V26.5" />
          <path d="M10 26.5H22" />
          <path d="M6.5 9.5H25.5" />
          <path d="M7.5 9.5L4.5 17.5C4.5 19.4 6 20.8 7.5 20.8C9 20.8 10.5 19.4 10.5 17.5L7.5 9.5Z" />
          <path d="M24.5 9.5L21.5 17.5C21.5 19.4 23 20.8 24.5 20.8C26 20.8 27.5 19.4 27.5 17.5L24.5 9.5Z" />
        </svg>
      );
  }
};
