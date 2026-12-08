/* Central ad configuration for Playbeat Live.
   Google AdSense is the primary network; its loader script is injected once
   from src/app/layout.tsx. Responsive display units activate per slot when
   a slot ID (created in the AdSense dashboard) is provided via env var.

   Env overrides (all optional):
     NEXT_PUBLIC_ADSENSE_CLIENT        — publisher ID (ca-pub-…)
     NEXT_PUBLIC_ADSENSE_SLOT_HEADER   — header leaderboard unit ID
     NEXT_PUBLIC_ADSENSE_SLOT_FOOTER   — footer unit ID
     NEXT_PUBLIC_ADSENSE_SLOT_PLAYER   — below-player unit ID
   Setting NEXT_PUBLIC_ADSENSE_CLIENT to an empty string disables all ads. */

export const ADSENSE_CLIENT_DEFAULT = "ca-pub-8299018145418498";

export const ADSENSE_CLIENT: string =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT === ""
    ? ""
    : process.env.NEXT_PUBLIC_ADSENSE_CLIENT || ADSENSE_CLIENT_DEFAULT;

export const ADSENSE_SLOT_IDS = {
  header: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HEADER || "",
  footer: process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER || "",
  player: process.env.NEXT_PUBLIC_ADSENSE_SLOT_PLAYER || "",
} as const;

export type AdSlotName = keyof typeof ADSENSE_SLOT_IDS;
