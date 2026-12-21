import { NextResponse } from "next/server";

import { HTTP_STATUS } from "@/lib/constants";
import type { ApiErrorResponse } from "@/types/enquiry";

export const POST = async (): Promise<NextResponse<ApiErrorResponse>> => {
  return NextResponse.json<ApiErrorResponse>(
    {
      message: "No active authenticated session token is available for refresh.",
      code: "UNAUTHENTICATED_SESSION",
    },
    { status: HTTP_STATUS.UNAUTHORIZED },
  );
};
