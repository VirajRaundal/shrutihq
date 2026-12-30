"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { IGNORE_TRACKING_KEY } from "@/lib/track";

function IgnoreTrackingListenerInner() {
  const searchParams = useSearchParams();
  const ignoreParam = searchParams.get("ignore");

  useEffect(() => {
    if (ignoreParam === "true") {
      try {
        window.localStorage.setItem(IGNORE_TRACKING_KEY, "true");
      } catch {
        // Ignore storage restrictions
      }
    } else if (ignoreParam === "false") {
      try {
        window.localStorage.removeItem(IGNORE_TRACKING_KEY);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, [ignoreParam]);

  return null;
}

export function IgnoreTrackingListener() {
  return (
    <Suspense fallback={null}>
      <IgnoreTrackingListenerInner />
    </Suspense>
  );
}
