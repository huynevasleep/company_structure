export type AnalyticsTrackEvent = "pageview" | "heartbeat";

export type AnalyticsDailyPoint = {
  date: string;
  visitors: number;
  pageViews: number;
};

export type AnalyticsOverview = {
  onlineNow: number;
  totalVisitors: number;
  visitorsToday: number;
  totalPageViews: number;
  updatedAt: string;
  daily: AnalyticsDailyPoint[];
};
