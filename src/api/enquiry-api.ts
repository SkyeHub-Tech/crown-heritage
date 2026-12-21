import type { NewsletterSubscribeData } from "@/schemas/newsletter-schema";
import { axiosBase } from "@/api/axios-instances";
import { API_ENDPOINTS } from "@/lib/routes";
import type {
  EnquiryFormData,
  EnquirySubmissionResponse,
} from "@/types/enquiry";

export const submitGeneralEnquiry = async (
  payload: EnquiryFormData,
): Promise<EnquirySubmissionResponse> => {
  const response = await axiosBase.post<EnquirySubmissionResponse>(
    API_ENDPOINTS.ENQUIRIES,
    payload,
  );
  return response.data;
};

export const subscribeToNewsletter = async (
  payload: NewsletterSubscribeData,
): Promise<{ readonly message: string }> => {
  const response = await axiosBase.post<{ readonly message: string }>(
    API_ENDPOINTS.NEWSLETTER,
    payload,
  );
  return response.data;
};
