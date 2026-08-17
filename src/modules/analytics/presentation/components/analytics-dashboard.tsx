"use client";

import { useCallback, useEffect, useState } from "react";

import {
  Activity,
  Eye,
  RefreshCw,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

import { ANALYTICS_DASHBOARD_REFRESH_MS } from "../../domain/analytics.constants";

import type {
  AnalyticsDailyPoint,
  AnalyticsOverview,
} from "../../domain/analytics.types";

const OVERVIEW_ENDPOINT = "/adminphs/api/analytics/overview";

const numberFormatter = new Intl.NumberFormat("pl-PL");

const dateFormatter = new Intl.DateTimeFormat("pl-PL", {
  day: "2-digit",
  month: "2-digit",
  timeZone: "UTC",
});

const fullDateFormatter = new Intl.DateTimeFormat("pl-PL", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

const timeFormatter = new Intl.DateTimeFormat("pl-PL", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

function formatNumber(value: number) {
  return numberFormatter.format(value);
}

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T12:00:00Z`));
}

function formatFullDate(value: string) {
  return fullDateFormatter.format(new Date(`${value}T12:00:00Z`));
}

/* =========================================================
 * METRIC CARD
 * ======================================================= */

type MetricCardProps = {
  label: string;
  value: number;
  description: string;
  icon: LucideIcon;
  live?: boolean;
};

function MetricCard({
  label,
  value,
  description,
  icon: Icon,
  live = false,
}: MetricCardProps) {
  return (
    <Card className="border-[var(--admin-border)] bg-[var(--admin-surface)] shadow-none">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm text-[var(--admin-muted-foreground)]">
                {label}
              </p>

              {live ? (
                <span
                  className="relative flex size-2"
                  title="Live"
                  aria-label="Live"
                >
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />

                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
              ) : null}
            </div>

            <p className="mt-2 text-3xl font-semibold tracking-tight">
              {formatNumber(value)}
            </p>

            <p className="mt-1 text-xs text-[var(--admin-muted-foreground)]">
              {description}
            </p>
          </div>

          <div className="shrink-0 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-background)] p-2.5">
            <Icon className="size-5" aria-hidden="true" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

/* =========================================================
 * VISITORS CHART
 * ======================================================= */

const visitorsChartConfig = {
  visitors: {
    label: "Użytkownicy",

    // Không cần thêm biến CSS riêng.
    // ChartContainer sẽ tạo --color-visitors từ giá trị này.
    color: "#d6bf55",
  },
} satisfies ChartConfig;

type VisitorsChartProps = {
  daily: AnalyticsDailyPoint[];
};

function VisitorsChart({ daily }: VisitorsChartProps) {
  return (
    <Card className="overflow-hidden border-[var(--admin-border)] bg-[var(--admin-surface)] shadow-none">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Użytkownicy — ostatnie 14 dni
        </CardTitle>

        <CardDescription className="text-[var(--admin-muted-foreground)]">
          Liczba unikalnych użytkowników publicznej strony każdego dnia.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-2 pb-4 sm:px-4 md:px-6">
        <ChartContainer
          config={visitorsChartConfig}
          className="h-[360px] w-full"
        >
          <AreaChart
            accessibilityLayer
            data={daily}
            margin={{
              top: 24,
              right: 16,
              bottom: 4,
              left: 0,
            }}
          >
            {/* =============================================
                GRADIENT
            ============================================== */}

            <defs>
              <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-visitors)"
                  stopOpacity={0.3}
                />

                <stop
                  offset="35%"
                  stopColor="var(--color-visitors)"
                  stopOpacity={0.15}
                />

                <stop
                  offset="70%"
                  stopColor="var(--color-visitors)"
                  stopOpacity={0.05}
                />

                <stop
                  offset="100%"
                  stopColor="var(--color-visitors)"
                  stopOpacity={0}
                />
              </linearGradient>

              {/* Glow nhẹ cho đường chart */}
              <filter
                id="visitorsGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="4" result="blur" />

                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* =============================================
                GRID
            ============================================== */}

            <CartesianGrid
              vertical={false}
              stroke="var(--admin-border)"
              strokeOpacity={0.8}
            />

            {/* =============================================
                X AXIS
            ============================================== */}

            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
              minTickGap={24}
              tickFormatter={(value: string) => formatDate(value)}
              tick={{
                fontSize: 11,
                fill: "var(--admin-muted-foreground)",
              }}
            />

            {/* =============================================
                Y AXIS
            ============================================== */}

            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              width={40}
              allowDecimals={false}
              tickCount={6}
              domain={[
                0,
                (dataMax: number) => {
                  if (dataMax <= 0) {
                    return 5;
                  }

                  if (dataMax <= 5) {
                    return 5;
                  }

                  return Math.ceil(dataMax * 1.15);
                },
              ]}
              tick={{
                fontSize: 11,
                fill: "var(--admin-muted-foreground)",
              }}
            />

            {/* =============================================
                TOOLTIP
            ============================================== */}

            <ChartTooltip
              cursor={{
                stroke: "var(--admin-muted-foreground)",
                strokeWidth: 1,
                strokeDasharray: "4 4",
                strokeOpacity: 0.4,
              }}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  labelFormatter={(value) => formatFullDate(String(value))}
                />
              }
            />

            {/* =============================================
                AREA / LINE
            ============================================== */}

            <Area
              type="monotone"
              dataKey="visitors"
              name="Użytkownicy"
              stroke="var(--color-visitors)"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="url(#visitorsGradient)"
              fillOpacity={1}
              filter="url(#visitorsGlow)"
              dot={{
                r: 3,
                fill: "var(--color-visitors)",
                stroke: "var(--admin-surface)",
                strokeWidth: 2,
              }}
              activeDot={{
                r: 6,
                fill: "var(--color-visitors)",
                stroke: "var(--admin-surface)",
                strokeWidth: 3,
              }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

/* =========================================================
 * ANALYTICS DASHBOARD
 * ======================================================= */

type AnalyticsDashboardProps = {
  initialData: AnalyticsOverview;
};

export function AnalyticsDashboard({ initialData }: AnalyticsDashboardProps) {
  const [overview, setOverview] = useState(initialData);

  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    if (document.visibilityState !== "visible") {
      return;
    }

    try {
      setIsRefreshing(true);

      const response = await fetch(OVERVIEW_ENDPOINT, {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });

      if (!response.ok) {
        return;
      }

      const data = (await response.json()) as AnalyticsOverview;

      setOverview(data);
    } catch {
      // Analytics refresh không được làm crash dashboard.
      // Giữ lại dữ liệu gần nhất nếu request lỗi.
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      void refresh();
    }, ANALYTICS_DASHBOARD_REFRESH_MS);

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        void refresh();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [refresh]);

  return (
    <div className="space-y-5">
      {/* =============================================
          KPI
      ============================================== */}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Online teraz"
          value={overview.onlineNow}
          description="Aktywni w ostatnich 60 sekundach"
          icon={Activity}
          live
        />

        <MetricCard
          label="Łącznie użytkownicy"
          value={overview.totalVisitors}
          description="Unikalne przeglądarki"
          icon={Users}
        />

        <MetricCard
          label="Dzisiaj"
          value={overview.visitorsToday}
          description="Unikalni użytkownicy dzisiaj"
          icon={UserCheck}
        />

        <MetricCard
          label="Łącznie odsłony"
          value={overview.totalPageViews}
          description="Wszystkie odsłony strony"
          icon={Eye}
        />
      </section>

      {/* =============================================
          CHART
      ============================================== */}

      <VisitorsChart daily={overview.daily} />

      {/* =============================================
          LAST REFRESH
      ============================================== */}

      <div className="flex items-center justify-end gap-2 text-xs text-[var(--admin-muted-foreground)]">
        <RefreshCw
          className={`size-3.5 ${isRefreshing ? "animate-spin" : ""}`}
          aria-hidden="true"
        />

        <span>
          Aktualizacja: {timeFormatter.format(new Date(overview.updatedAt))}
        </span>
      </div>
    </div>
  );
}
