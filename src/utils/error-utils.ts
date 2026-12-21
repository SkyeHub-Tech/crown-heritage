import axios from "axios";

import type { ApiErrorResponse } from "@/types/enquiry";

export const extractUserFriendlyError = (error: unknown): string => {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    const serverMessage = error.response?.data?.message;
    if (typeof serverMessage === "string" && serverMessage.trim().length > 0) {
      return serverMessage;
    }
    return "We could not deliver your enquiry just now. Please verify your connection or contact us directly by email.";
  }

  if (error instanceof Error && error.message.trim().length > 0) {
    return error.message;
  }

  return "An unexpected error occurred while processing your request. Please try again shortly.";
};
