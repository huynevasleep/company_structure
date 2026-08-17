import { NextResponse } from "next/server";

import { getAnalyticsOverview } from "@/modules/analytics/infrastructure/analytics.repository";

import { getAdminSessionUseCase } from "@/modules/auth/infrastructure/auth.container";

import { getAdminSessionCookie } from "@/modules/auth/presentation/server/session-cookie";

export async function GET() {
  const token = await getAdminSessionCookie();

  const session = await getAdminSessionUseCase.execute(token);

  if (!session) {
    return NextResponse.json(
      {
        error: "Unauthorized",
      },
      {
        status: 401,
      },
    );
  }

  const overview = await getAnalyticsOverview();

  return NextResponse.json(overview, {
    headers: {
      "cache-control": "no-store",
    },
  });
}
