"use client";

/* Google Consent Mode v2 banner for Playbeat Live.
 *
 * Consent defaults (all denied) are set inline in src/app/layout.tsx BEFORE
 * the AdSense loader runs; adsbygoogle.js reads the consent commands from
 * window.dataLayer. This banner collects the visitor's choice, persists it
 * in localStorage ("pb-consent") and pushes a consent/update command.
 *
 * - Accept  -> ad_storage/ad_user_data/ad_personalization granted
 *              (personalized ads where allowed)
 * - Reject  -> stays denied (Google serves limited, non-personalized ads)
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie } from "lucide-react";

const KEY = "pb-consent";

type ConsentValue = "granted" | "denied";

interface GtagWindow {
  gtag?: (...args: unknown[]) => void;
}

function applyConsent(granted: boolean) {
  const value: ConsentValue = granted ? "granted" : "denied";
  const args: Record<string, ConsentValue> = {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  };
  try {
    (window as GtagWindow).gtag?.("consent", "update", args);
  } catch {
    /* consent push is best-effort */
  }
}

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {
      /* private mode */
    }
    if (stored) return;
    // defer one tick: avoids synchronous setState inside the effect
    const id = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  if (!visible) return null;

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch {
      /* private mode */
    }
    applyConsent(granted);
    setVisible(false);
  };

  return (
    <div className="fixed inset-x-3 bottom-3 z-[70] sm:inset-x-auto sm:bottom-5 sm:left-5">
      <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-[#141416]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 size-4 shrink-0 text-theme" />
          <p className="text-xs leading-relaxed text-zinc-400">
            This site is free and funded by ads. Google AdSense may use cookies
            to serve and measure advertising — accept for personalized ads, or
            reject for non-personalized only. Your favorites and watch history
            always stay on your device.{" "}
            <Link
              href="/privacy-policy"
              className="text-theme/90 underline-offset-2 hover:underline"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
        <div className="mt-3 flex items-center justify-end gap-2">
          <button
            onClick={() => choose(false)}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-zinc-300 transition-colors hover:bg-white/10"
          >
            Reject
          </button>
          <button
            onClick={() => choose(true)}
            className="rounded-full bg-theme px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-theme/25 transition-all hover:brightness-110"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
