import { useMutation, type UseMutationResult } from "@tanstack/react-query";

import { submitGeneralEnquiry, subscribeToNewsletter } from "@/api/enquiry-api";
import type { NewsletterSubscribeData } from "@/schemas/newsletter-schema";
import type {
  EnquiryFormData,
  EnquirySubmissionResponse,
} from "@/types/enquiry";

export const useSubmitEnquiry = (): UseMutationResult<
  EnquirySubmissionResponse,
  unknown,
  EnquiryFormData
> => {
  return useMutation<EnquirySubmissionResponse, unknown, EnquiryFormData>({
    mutationFn: (payload: EnquiryFormData) => submitGeneralEnquiry(payload),
  });
};

export const useSubscribeNewsletter = (): UseMutationResult<
  { readonly message: string },
  unknown,
  NewsletterSubscribeData
> => {
  return useMutation<{ readonly message: string }, unknown, NewsletterSubscribeData>({
    mutationFn: (payload: NewsletterSubscribeData) => subscribeToNewsletter(payload),
  });
};
