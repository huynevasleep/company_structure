import "server-only";

import { prisma } from "@/infrastructure/database/prisma";

import {
  ANALYTICS_CHART_DAYS,
  ANALYTICS_DEFAULT_TIMEZONE,
  ANALYTICS_ONLINE_WINDOW_SECONDS,
} from "../domain/analytics.constants";

import type {
  AnalyticsOverview,
  AnalyticsTrackEvent,
} from "../domain/analytics.types";

const analyticsTimezone =
  process.env.ANALYTICS_TIMEZONE?.trim() || ANALYTICS_DEFAULT_TIMEZONE;

const analyticsDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: analyticsTimezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function getAnalyticsDay(date: Date): Date {
  const parts = analyticsDateFormatter.formatToParts(date);

  const year = Number(parts.find((part) => part.type === "year")?.value);

  const month = Number(parts.find((part) => part.type === "month")?.value);

  const day = Number(parts.find((part) => part.type === "day")?.value);

  return new Date(Date.UTC(year, month - 1, day));
}

function toDateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function getDateRange(days: number, now: Date) {
  const safeDays = Math.max(1, Math.min(days, 90));

  const today = getAnalyticsDay(now);

  const start = new Date(today);

  start.setUTCDate(start.getUTCDate() - (safeDays - 1));

  const range = Array.from({ length: safeDays }, (_, index) => {
    const date = new Date(start);

    date.setUTCDate(date.getUTCDate() + index);

    return date;
  });

  return {
    start,
    today,
    range,
  };
}

type TrackAnalyticsInput = {
  anonymousId: string;
  event: AnalyticsTrackEvent;
  now?: Date;
};

export async function trackAnalyticsEvent({
  anonymousId,
  event,
  now = new Date(),
}: TrackAnalyticsInput): Promise<void> {
  const isPageView = event === "pageview";

  const day = getAnalyticsDay(now);

  await prisma.$transaction(async (tx) => {
    const visitor = await tx.analyticsVisitor.upsert({
      where: {
        anonymousId,
      },

      create: {
        anonymousId,

        firstSeenAt: now,

        lastSeenAt: now,

        totalPageViews: isPageView ? 1 : 0,
      },

      update: {
        lastSeenAt: now,

        ...(isPageView
          ? {
              totalPageViews: {
                increment: 1,
              },
            }
          : {}),
      },

      select: {
        id: true,
      },
    });

    if (!isPageView) {
      return;
    }

    await tx.analyticsVisitorDay.upsert({
      where: {
        visitorId_day: {
          visitorId: visitor.id,

          day,
        },
      },

      create: {
        visitorId: visitor.id,

        day,

        pageViews: 1,
      },

      update: {
        pageViews: {
          increment: 1,
        },
      },
    });
  });
}

export async function getAnalyticsOverview(
  days = ANALYTICS_CHART_DAYS,
): Promise<AnalyticsOverview> {
  const now = new Date();

  const { start, today, range } = getDateRange(days, now);

  const onlineSince = new Date(
    now.getTime() - ANALYTICS_ONLINE_WINDOW_SECONDS * 1000,
  );

  const [
    onlineNow,
    totalVisitors,
    visitorsToday,
    totalPageViewsResult,
    dailyRows,
  ] = await Promise.all([
    prisma.analyticsVisitor.count({
      where: {
        lastSeenAt: {
          gte: onlineSince,
        },
      },
    }),

    prisma.analyticsVisitor.count(),

    prisma.analyticsVisitorDay.count({
      where: {
        day: today,
      },
    }),

    prisma.analyticsVisitor.aggregate({
      _sum: {
        totalPageViews: true,
      },
    }),

    prisma.analyticsVisitorDay.groupBy({
      by: ["day"],

      where: {
        day: {
          gte: start,
          lte: today,
        },
      },

      _count: {
        _all: true,
      },

      _sum: {
        pageViews: true,
      },

      orderBy: {
        day: "asc",
      },
    }),
  ]);

  const dailyMap = new Map<
    string,
    {
      visitors: number;
      pageViews: number;
    }
  >();

  for (const date of range) {
    dailyMap.set(toDateKey(date), {
      visitors: 0,
      pageViews: 0,
    });
  }

  for (const row of dailyRows) {
    const key = toDateKey(row.day);

    dailyMap.set(key, {
      visitors: row._count._all,

      pageViews: row._sum.pageViews ?? 0,
    });
  }

  return {
    onlineNow,

    totalVisitors,

    visitorsToday,

    totalPageViews: totalPageViewsResult._sum.totalPageViews ?? 0,

    updatedAt: now.toISOString(),

    daily: Array.from(dailyMap, ([date, value]) => ({
      date,

      visitors: value.visitors,

      pageViews: value.pageViews,
    })),
  };
}
