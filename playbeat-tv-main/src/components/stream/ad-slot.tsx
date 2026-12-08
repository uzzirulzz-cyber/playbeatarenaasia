/* Playbeat Live ad slots.

   Each slot resolves independently, in this order:
     1. Google AdSense unit — active when a slot ID is configured
        (see src/lib/ads.ts). The adsbygoogle loader is injected once from
        src/app/layout.tsx.
     2. Raw snippet fallback — a full <script>/<ins> snippet from another
        network (Monetag / Adsterra / …) via NEXT_PUBLIC_AD_* env vars.
   A slot with no configuration renders nothing at all (zero layout shift).

   Slots:
     header — leaderboard under the header (home + VOD hubs)
     footer — above the footer (home + VOD hubs)
     player — strip below the video on the fullscreen VOD player pages */

import { ADSENSE_CLIENT, ADSENSE_SLOT_IDS, type AdSlotName } from "@/lib/ads";
import { AdSenseUnit } from "./adsense-unit";

const RAW_SNIPPETS = {
  header: process.env.NEXT_PUBLIC_AD_HEADER,
  footer: process.env.NEXT_PUBLIC_AD_FOOTER,
  player: process.env.NEXT_PUBLIC_AD_PLAYER,
} as const;

export type { AdSlotName };

export function AdSlot({
  slot,
  className,
}: {
  slot: AdSlotName;
  className?: string;
}) {
  const slotId = ADSENSE_SLOT_IDS[slot];
  if (ADSENSE_CLIENT && slotId) {
    return <AdSenseUnit slotId={slotId} className={className} />;
  }

  const code = RAW_SNIPPETS[slot];
  if (!code) return null;
  return (
    <div
      className={`w-full overflow-hidden text-center ${className ?? ""}`}
      data-ad-slot={slot}
      aria-hidden
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
