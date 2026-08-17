import { randomUUID } from "node:crypto";

import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import {
  ANALYTICS_VISITOR_COOKIE,
  ANALYTICS_VISITOR_COOKIE_MAX_AGE_SECONDS,
} from "@/modules/analytics/domain/analytics.constants";

import { trackAnalyticsEvent } from "@/modules/analytics/infrastructure/analytics.repository";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type TrackBody = {
  event?: unknown;
};

export async function POST(request: NextRequest) {
  const fetchSite = request.headers.get("sec-fetch-site");

  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return NextResponse.json(
      {
        ok: false,
      },
      {
        status: 403,
      },
    );
  }

  let body: TrackBody;

  try {
    body = (await request.json()) as TrackBody;
  } catch {
    return NextResponse.json(
      {
        ok: false,
      },
      {
        status: 400,
      },
    );
  }

  if (body.event !== "pageview" && body.event !== "heartbeat") {
    return NextResponse.json(
      {
        ok: false,
      },
      {
        status: 400,
      },
    );
  }

  const cookieStore = await cookies();

  const currentVisitorId = cookieStore.get(ANALYTICS_VISITOR_COOKIE)?.value;

  let anonymousId = currentVisitorId;

  if (!anonymousId || !UUID_PATTERN.test(anonymousId)) {
    anonymousId = randomUUID();

    cookieStore.set(ANALYTICS_VISITOR_COOKIE, anonymousId, {
      httpOnly: true,

      secure: process.env.NODE_ENV === "production",

      sameSite: "lax",

      path: "/",

      maxAge: ANALYTICS_VISITOR_COOKIE_MAX_AGE_SECONDS,
    });
  }

  await trackAnalyticsEvent({
    anonymousId,

    event: body.event,
  });

  return NextResponse.json(
    {
      ok: true,
    },
    {
      headers: {
        "cache-control": "no-store",
      },
    },
  );
}
