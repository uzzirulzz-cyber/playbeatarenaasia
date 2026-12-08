"use client";

/* One responsive Google AdSense display unit. Pushes the unit into the
   adsbygoogle queue on mount; the loader script itself lives in
   src/app/layout.tsx. If the loader is missing or blocked (ad blockers),
   the unit simply stays empty — no errors, no layout shift. */

import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT } from "@/lib/ads";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export function AdSenseUnit({
  slotId,
  className,
}: {
  slotId: string;
  className?: string;
}) {
  const insRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (pushed.current || !insRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      /* loader not ready or blocked — leave the unit unfilled */
    }
  }, []);

  return (
    <div className={`w-full overflow-hidden text-center ${className ?? ""}`}>
      <ins
        ref={insRef}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
