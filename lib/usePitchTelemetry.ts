"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "./track";

interface PitchTelemetryOptions {
  route: string;
  active?: boolean;
}

export function usePitchTelemetry({
  route,
  active = true,
}: PitchTelemetryOptions): void {
  const openedRef = useRef(false);
  const deepReadFiredRef = useRef(false);

  // Fire pitch_room_opened once per mount
  useEffect(() => {
    if (openedRef.current) return;
    openedRef.current = true;
    trackEvent({ event: "pitch_room_opened", route });
  }, [route]);

  // Fire deep_read once when user scrolls >= 75% AND has spent >= 35s
  useEffect(() => {
    if (!active || deepReadFiredRef.current) return;

    let timeReached = false;
    let scrollReached = false;

    const maybeFire = () => {
      if (deepReadFiredRef.current || !timeReached || !scrollReached) return;
      deepReadFiredRef.current = true;
      trackEvent({
        event: "deep_read",
        route,
        meta: { minSeconds: 35, minScrollPct: 75 },
      });
    };

    const checkScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const ratio = window.scrollY / scrollable;
      if (ratio >= 0.75) {
        scrollReached = true;
        maybeFire();
      }
    };

    const timer = window.setTimeout(() => {
      timeReached = true;
      checkScroll();
      maybeFire();
    }, 35_000);

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkScroll);
    };
  }, [route, active]);
}
