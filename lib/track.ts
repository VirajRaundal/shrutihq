export type TrackEventName =
  | "pitch_room_opened"
  | "drip_gate_unlocked"
  | "deep_read"
  | "high_intent_action";

export interface TrackOptions {
  event: TrackEventName;
  route: string;
  src?: string | null;
  meta?: Record<string, string | number | boolean | null | undefined>;
}

export const IGNORE_TRACKING_KEY = "shruti_ignore_tracking";

export function isTrackingIgnored(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(IGNORE_TRACKING_KEY) === "true";
  } catch {
    return false;
  }
}

export function trackEvent({ event, route, src, meta }: TrackOptions): void {
  if (typeof window === "undefined" || isTrackingIgnored()) return;

  const resolvedSrc =
    src !== undefined
      ? src
      : new URLSearchParams(window.location.search).get("src");

  const body = JSON.stringify({
    event,
    route,
    src: resolvedSrc,
    meta,
  });

  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      const sent = navigator.sendBeacon("/api/track", blob);
      if (sent) return;
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Telemetry must never interrupt user interactions
  }
}
