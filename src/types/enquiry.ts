import { z } from "zod";

import { enquiryFormSchema } from "@/schemas/enquiry-schema";

export type EnquiryFormData = z.infer<typeof enquiryFormSchema>;

export type EnquirySubjectValue = EnquiryFormData["subject"];

export interface EnquirySubmissionResponse {
  readonly referenceId: string;
  readonly submittedAt: string;
  readonly message: string;
}

export interface ApiErrorResponse {
  readonly message: string;
  readonly code: string;
}
