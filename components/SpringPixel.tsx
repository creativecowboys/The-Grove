"use client";

import { useEffect, useSyncExternalStore } from "react";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded?: boolean;
  version?: string;
  push?: Fbq;
};
type PixelWindow = Window & {
  fbq?: Fbq;
  _fbq?: Fbq;
  grovePixelInitialized?: string;
  grovePixelPageViewed?: boolean;
  grovePixelConsent?: "allow" | "decline";
};
const consentKey = "grove_ad_measurement";
const changeEvent = "grove-ad-consent-changed";
const validId = (id: string) => /^\d{10,20}$/.test(id);
function consent(): "allow" | "decline" | null {
  if (typeof window === "undefined") return null;
  const w = window as PixelWindow;
  if (w.grovePixelConsent) return w.grovePixelConsent;
  try {
    const value = localStorage.getItem(consentKey);
    return value === "allow" || value === "decline" ? value : null;
  } catch { return null; }
}
function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("storage", listener);
  return () => { window.removeEventListener(changeEvent, listener); window.removeEventListener("storage", listener); };
}
function startPixel(id: string) {
  if (!validId(id) || consent() !== "allow") return;
  // Only the live landing page may send production measurement.
  if (window.location.hostname !== "thegroveatdefoorfarm.com" && window.location.hostname !== "www.thegroveatdefoorfarm.com") return;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return;
  const w = window as PixelWindow;
  if (!w.fbq) {
    const q = ((...args: unknown[]) => { if (q.callMethod) q.callMethod(...args); else q.queue.push(args); }) as Fbq;
    q.queue = []; q.loaded = true; q.version = "2.0"; q.push = q;
    w.fbq = q; w._fbq = q;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    script.id = "grove-meta-pixel";
    document.head.appendChild(script);
  }
  if (w.grovePixelInitialized !== id) {
    // No advanced matching, automated events, or form values.
    w.fbq("set", "autoConfig", false, id);
    w.fbq("init", id);
    w.grovePixelInitialized = id;
  }
  w.fbq("consent", "grant");
  if (!w.grovePixelPageViewed) {
    w.fbq("trackSingle", id, "PageView");
    w.grovePixelPageViewed = true;
  }
}
function choose(value: "allow" | "decline", id: string) {
  const w = window as PixelWindow;
  w.grovePixelConsent = value;
  try { localStorage.setItem(consentKey, value); } catch {}
  if (value === "allow") startPixel(id);
  else w.fbq?.("consent", "revoke");
  window.dispatchEvent(new Event(changeEvent));
}
export function trackSpringLead(pixelId: string, accepted: boolean) {
  if (!accepted || consent() !== "allow" || !validId(pixelId)) return;
  if ((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return;
  const w = window as PixelWindow;
  startPixel(pixelId);
  if (w.grovePixelInitialized === pixelId) w.fbq?.("trackSingle", pixelId, "Lead");
}
export default function SpringPixel({ pixelId }: { pixelId: string }) {
  const saved = useSyncExternalStore(subscribe, consent, () => null);
  useEffect(() => {
    if (saved === "allow") startPixel(pixelId);
  }, [saved,pixelId]);
  if (!validId(pixelId)) return null;
  return (
    <details className="mt-4 max-w-md mx-auto text-xs text-bark/80" aria-label="Advertising measurement preferences">
      <summary className="cursor-pointer w-fit mx-auto underline underline-offset-2 hover:text-gold-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#795f3d]">Advertising preferences</summary>
      <div className="mt-3 rounded-sm border border-bark/15 bg-cream p-4 text-left space-y-3">
        <p>Optional: allow Meta advertising measurement to help us understand ad visits and successful tour inquiries. Meta receives browser activity, not the details you enter in the inquiry form. Your choice does not affect your inquiry.</p>
        <p role="status">Current preference: {saved === "allow" ? "On" : "Off"}</p>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={saved === "allow"} onClick={() => choose("allow",pixelId)} className="px-4 py-2 text-white bg-[#795f3d] hover:bg-[#604a30] font-bold">Allow</button>
          <button type="button" aria-pressed={saved === "decline"} onClick={() => choose("decline",pixelId)} className="px-4 py-2 border border-bark/40 font-bold hover:bg-white">No thanks</button>
        </div>
      </div>
    </details>
  );
}
