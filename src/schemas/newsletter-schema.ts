import { z } from "zod";

export const newsletterSubscribeSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .email("Please enter a valid email address, for example name@example.com.")
    .max(160, "Email address must be 160 characters or fewer."),
});

export type NewsletterSubscribeData = z.infer<typeof newsletterSubscribeSchema>;
