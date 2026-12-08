"use client";

/*
 * PWA installation for Playbeat Live.
 *
 * - Captures the Chromium `beforeinstallprompt` event once and shares it
 *   between every Install-App button via a tiny external store (no
 *   setState-in-effect, no hydration mismatch: server snapshot = "idle",
 *   and the buttons render nothing until the client decides).
 * - On iOS Safari (which has no install prompt) the button opens a styled
 *   "Share -> Add to Home Screen" instruction sheet.
 * - When the app already runs standalone the buttons hide automatically.
 * - Also registers /sw.js (production only) once, from the same module.
 */

import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { Download, Share, SquarePlus, Check, X, MonitorSmartphone } from "lucide-react";

/* ------------------------------ install store ----------------------------- */

type InstallState = "idle" | "unsupported" | "promptable" | "ios" | "installed";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let state: InstallState = "idle";
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function isStandalone(): boolean {
  return (
    (typeof matchMedia === "function" &&
      matchMedia("(display-mode: standalone)").matches) ||
    (typeof matchMedia === "function" &&
      matchMedia("(display-mode: minimal-ui)").matches) ||
    (typeof navigator !== "undefined" &&
      (navigator as Navigator & { standalone?: boolean }).standalone === true)
  );
}

function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iosUa = /iphone|ipad|ipod/i.test(ua);
  // iPadOS 13+ masquerades as desktop Safari
  const ipadOs = /macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
  return iosUa || ipadOs;
}

function detect(): InstallState {
  if (typeof window === "undefined") return "idle";
  if (isStandalone()) return "installed";
  if (deferredPrompt) return "promptable";
  if (isIos()) return "ios";
  // Chromium without the event (yet) — stay "idle", the event may still fire.
  return "idle";
}

function subscribe(cb: () => void): () => void {
  if (listeners.size === 0 && typeof window !== "undefined") {
    state = detect();

    window.addEventListener("beforeinstallprompt", (e: Event) => {
      e.preventDefault();
      deferredPrompt = e as BeforeInstallPromptEvent;
      if (!isStandalone()) {
        state = "promptable";
        emit();
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      state = "installed";
      emit();
    });

    const mq = matchMedia("(display-mode: standalone)");
    const onModeChange = () => {
      const next = detect();
      if (next !== state) {
        state = next;
        emit();
      }
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onModeChange);
    }
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot(): InstallState {
  return state;
}

function getServerSnapshot(): InstallState {
  return "idle";
}

/* ------------------------------ SW registration --------------------------- */

let swRegistered = false;
function doRegister() {
  if (swRegistered) return;
  swRegistered = true;
  navigator.serviceWorker
    .register("/sw.js", { scope: "/" })
    .catch(() => {
      // never break the app because of SW registration
      swRegistered = false;
    });
}
export function registerPlaybeatServiceWorker() {
  if (swRegistered || typeof window === "undefined") return;
  if (process.env.NODE_ENV !== "production") return; // production only
  if (!("serviceWorker" in navigator)) return;
  if (document.readyState === "complete") {
    doRegister();
  } else {
    window.addEventListener("load", doRegister, { once: true });
  }
}

/* --------------------------------- buttons -------------------------------- */

function useInstall() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const promptInstall = useCallback(async (): Promise<"accepted" | "dismissed" | "failed"> => {
    if (!deferredPrompt) return "failed";
    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      deferredPrompt = null;
      state = outcome === "accepted" ? "installed" : detect();
      emit();
      return outcome;
    } catch {
      return "failed";
    }
  }, []);

  return { state: current, promptInstall };
}

export function PwaInstaller() {
  // Mount-once sidekick rendered inside AppShell: registers the SW and
  // pre-warms the install detection. Renders nothing.
  useEffect(() => {
    registerPlaybeatServiceWorker();
  }, []);
  return null;
}

/* Metallic gold treatment shared by both surfaces — matches the premium
   header spec: light-gold -> gold -> deep-gold gradient, midnight text,
   soft glow, inset highlight for the metallic sheen. */
const GOLD_BTN =
  "inline-flex h-9 items-center gap-1.5 rounded-full bg-theme font-bold text-[#ffffff] shadow-[0_0_16px_var(--theme-glow),inset_0_1px_0_rgba(255,255,255,0.55)] ring-1 ring-theme/50 transition-all duration-200 hover:shadow-[0_0_22px_var(--theme-glow),inset_0_1px_0_rgba(255,255,255,0.6)] hover:brightness-105 active:scale-95";

export function InstallAppButton({ variant }: { variant: "header" | "footer" }) {
  const { state, promptInstall } = useInstall();
  const [iosOpen, setIosOpen] = useState(false);

  const visible = state === "promptable" || state === "ios";
  if (!visible) return null;

  const onClick = () => {
    if (state === "promptable") void promptInstall();
    else setIosOpen(true);
  };

  if (variant === "header") {
    return (
      <>
        <button
          type="button"
          onClick={onClick}
          aria-label="Install Playbeat Live app"
          title="Install Playbeat Live app"
          className={cn(GOLD_BTN, "px-3 sm:px-4")}
        >
          <Download className="size-4" strokeWidth={2.5} />
          <span className="hidden text-[13px] sm:inline">Install App</span>
        </button>
        <IosInstallSheet open={iosOpen} onClose={() => setIosOpen(false)} />
      </>
    );
  }

  return (
    <>
      <li>
        <button
          type="button"
          onClick={onClick}
          aria-label="Install Playbeat Live app"
          className={cn(GOLD_BTN, "px-4 text-xs")}
        >
          <Download className="size-3.5" strokeWidth={2.5} /> Install App
        </button>
      </li>
      <IosInstallSheet open={iosOpen} onClose={() => setIosOpen(false)} />
    </>
  );
}

/* ---------------------------- iOS instruction sheet ----------------------- */

function IosInstallSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Hydration-safe "mounted" flag: false on the server & first render,
  // true afterwards — without setState-in-effect.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  /*
   * Rendered through a portal: the header/footer ancestors use sticky +
   * backdrop-blur, which would otherwise become the containing block for
   * position:fixed and trap the sheet inside the 4rem header bar.
   */
  if (!open || !mounted) return null;
  const steps = [
    {
      icon: <Share className="size-5 text-theme" />,
      title: "Tap the Share button",
      desc: "In Safari's bottom toolbar (the square with an arrow pointing up).",
    },
    {
      icon: <SquarePlus className="size-5 text-theme" />,
      title: "Choose “Add to Home Screen”",
      desc: "Scroll down the Share sheet if you don't see it right away.",
    },
    {
      icon: <Check className="size-5 text-theme" />,
      title: "Tap Add",
      desc: "Playbeat Live appears on your Home Screen like a native app — full screen, no browser bars.",
    },
  ];

  return createPortal(
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Install Playbeat Live on iOS"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-3xl border border-theme/15 bg-[#141416] shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/5 p-5">
          <div className="flex items-center gap-3">
            <img
              src="/icons/pwa-192.png"
              alt=""
              className="size-11 rounded-2xl ring-1 ring-theme/25"
            />
            <div>
              <h2 className="text-sm font-bold text-zinc-50">
                Install Playbeat Live
              </h2>
              <p className="text-[11px] text-zinc-500">
                on your iPhone or iPad — takes 10 seconds
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 shrink-0 place-items-center rounded-full text-zinc-500 transition-colors hover:bg-white/5 hover:text-zinc-200"
          >
            <X className="size-4" />
          </button>
        </div>

        <ol className="space-y-4 p-5">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-3.5">
              <div className="grid size-10 shrink-0 place-items-center rounded-2xl border border-theme/15 bg-theme/[0.06]">
                {s.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-zinc-100">
                  <span className="mr-1.5 text-theme/70">{i + 1}.</span>
                  {s.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                  {s.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex items-center gap-2 border-t border-white/5 bg-white/[0.02] px-5 py-3.5 text-[11px] leading-relaxed text-zinc-500">
          <MonitorSmartphone className="size-3.5 shrink-0 text-theme/60" />
          Works from Safari on iPhone &amp; iPad. On Android, Chrome or Edge
          you&apos;ll get a one-tap install dialog instead.
        </div>
      </div>
    </div>,
    document.body
  );
}
