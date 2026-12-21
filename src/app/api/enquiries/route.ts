import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

import { HTTP_STATUS } from "@/lib/constants";
import { enquiryFormSchema } from "@/schemas/enquiry-schema";
import type {
  ApiErrorResponse,
  EnquirySubmissionResponse,
} from "@/types/enquiry";

const REFERRAL_BLOCKLIST_PATTERNS = [
  /\bdate of birth\b/i,
  /\bd\.?o\.?b\.?\b/i,
  /\bnhs number\b/i,
  /\bchild protection plan\b/i,
  /\bemergency placement\b/i,
];

export const POST = async (
  request: Request,
): Promise<NextResponse<EnquirySubmissionResponse | ApiErrorResponse>> => {
  try {
    const rawBody: unknown = await request.json();
    const parsed = enquiryFormSchema.safeParse(rawBody);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message;
      return NextResponse.json<ApiErrorResponse>(
        {
          message:
            firstIssue ??
            "Please check the highlighted form fields and try again.",
          code: "VALIDATION_ERROR",
        },
        { status: HTTP_STATUS.BAD_REQUEST },
      );
    }

    const combinedText = `${parsed.data.message} ${parsed.data.organisation ?? ""}`;
    const containsReferralIndicators = REFERRAL_BLOCKLIST_PATTERNS.some(
      (pattern) => pattern.test(combinedText),
    );

    if (containsReferralIndicators) {
      return NextResponse.json<ApiErrorResponse>(
        {
          message:
            "This form accepts general enquiries only. Please remove any child-identifiable details or placement referral information before submitting.",
          code: "REFERRAL_CONTENT_BLOCKED",
        },
        { status: HTTP_STATUS.BAD_REQUEST },
      );
    }

    const referenceId = `CH-${randomUUID().slice(0, 8).toUpperCase()}`;

    return NextResponse.json<EnquirySubmissionResponse>(
      {
        referenceId,
        submittedAt: new Date().toISOString(),
        message:
          "Your general enquiry has been logged by Crowned Heritage (pre-registration enquiry desk placeholder). A member of our team will respond as soon as possible.",
      },
      { status: HTTP_STATUS.CREATED },
    );
  } catch {
    return NextResponse.json<ApiErrorResponse>(
      {
        message:
          "We were unable to process your enquiry payload. Please try again shortly.",
        code: "INVALID_REQUEST_PAYLOAD",
      },
      { status: HTTP_STATUS.BAD_REQUEST },
    );
  }
};
