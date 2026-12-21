import { z } from "zod";

import { ENQUIRY_SUBJECT_OPTIONS } from "@/lib/constants";

const allowedSubjectValues = ENQUIRY_SUBJECT_OPTIONS.map((item) => item.value) as [
  (typeof ENQUIRY_SUBJECT_OPTIONS)[number]["value"],
  ...(typeof ENQUIRY_SUBJECT_OPTIONS)[number]["value"][],
];

export const enquiryFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address must be 160 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .optional()
    .or(z.literal("")),
  organisation: z
    .string()
    .trim()
    .max(120, "Organisation name must be 120 characters or fewer.")
    .optional()
    .or(z.literal("")),
  subject: z.enum(allowedSubjectValues, {
    errorMap: () => ({ message: "Please select an enquiry subject." }),
  }),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters so we know how to help.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  consent: z.literal(true, {
    errorMap: () => ({
      message:
        "Please tick the box to confirm we can use these details to reply to you.",
    }),
  }),
});
