"use client";

import { useEffect, useRef } from "react";

import { usePathname } from "next/navigation";

import { ANALYTICS_HEARTBEAT_INTERVAL_MS } from "../../domain/analytics.constants";

const TRACK_ENDPOINT = "/api/analytics/track";

function sendAnalyticsEvent(event: "pageview" | "heartbeat") {
  void fetch(TRACK_ENDPOINT, {
    method: "POST",

    headers: {
      "content-type": "application/json",
    },

    body: JSON.stringify({
      event,
    }),

    credentials: "same-origin",

    keepalive: true,

    cache: "no-store",
  }).catch(() => {
    // Analytics không được phép làm hỏng public page.
  });
}

export function PublicAnalyticsTracker() {
  const pathname = usePathname();

  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) {
      return;
    }

    if (lastTrackedPath.current === pathname) {
      return;
    }

    lastTrackedPath.current = pathname;

    sendAnalyticsEvent("pageview");
  }, [pathname]);

  useEffect(() => {
    function heartbeat() {
      if (document.visibilityState !== "visible") {
        return;
      }

      sendAnalyticsEvent("heartbeat");
    }

    const intervalId = window.setInterval(
      heartbeat,
      ANALYTICS_HEARTBEAT_INTERVAL_MS,
    );

    function handleVisibilityChange() {
      if (document.visibilityState === "visible") {
        heartbeat();
      }
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearInterval(intervalId);

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return null;
}
