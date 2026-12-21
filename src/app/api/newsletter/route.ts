import { NextResponse } from "next/server";

import { HTTP_STATUS } from "@/lib/constants";
import { newsletterSubscribeSchema } from "@/schemas/newsletter-schema";
import type { ApiErrorResponse } from "@/types/enquiry";

interface NewsletterSubscribeResponse {
  readonly message: string;
}

/**
 * Placeholder endpoint, mirroring /api/enquiries: it validates the address but
 * does not store it yet. Connect an email provider here before launch.
 */
export const POST = async (
  request: Request,
): Promise<NextResponse<NewsletterSubscribeResponse | ApiErrorResponse>> => {
  try {
    const parsed = newsletterSubscribeSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json<ApiErrorResponse>(
        {
          message: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
          code: "VALIDATION_ERROR",
        },
        { status: HTTP_STATUS.BAD_REQUEST },
      );
    }
    return NextResponse.json<NewsletterSubscribeResponse>(
      { message: "Thank you. You are on our list for the next update." },
      { status: HTTP_STATUS.CREATED },
    );
  } catch {
    return NextResponse.json<ApiErrorResponse>(
      { message: "We could not process that request. Please try again shortly.", code: "INVALID_REQUEST_PAYLOAD" },
      { status: HTTP_STATUS.BAD_REQUEST },
    );
  }
};
