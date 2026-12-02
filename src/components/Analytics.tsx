"use client";
import { useEffect, useState } from "react"; import { usePathname } from "next/navigation"; import { trackEvent } from "@/lib/track";
export default function Analytics({ pixelId }: { pixelId?: string }) {
  const path = usePathname(); const [consent, setConsent] = useState<string | null>("x");
  useEffect(() => { setConsent(localStorage.getItem("consent")); }, []);
  useEffect(() => { // Meta Pixel loads only with a pixel ID AND visitor consent
    const w = window as any; if (!pixelId || consent !== "yes" || w.fbq) return;
    const n: any = (w.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }); w._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
    const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s); n("init", pixelId);
  }, [pixelId, consent]);
  useEffect(() => { trackEvent("pageview", { pixel: "PageView" }); }, [path, consent]);
  useEffect(() => {
    const click = (e: MouseEvent) => { const el = (e.target as HTMLElement).closest("[data-track]") as HTMLElement | null; if (el) trackEvent("click", { label: el.dataset.track, pixel: el.dataset.pixel }); };
    const submit = (e: Event) => { if ((e.target as HTMLElement).hasAttribute("data-search")) trackEvent("search", { pixel: "Search" }); };
    document.addEventListener("click", click); document.addEventListener("submit", submit); return () => { document.removeEventListener("click", click); document.removeEventListener("submit", submit); };
  }, []);
  if (!pixelId || consent !== null) return null;
  return (<div className="fixed inset-x-0 bottom-0 z-50 flex flex-wrap items-center gap-3 bg-ink p-4 text-sm text-white">
    <span className="flex-1">We use a marketing pixel to measure ad performance. It never receives your name, email, phone or records.</span>
    <button className="rounded bg-teal px-3 py-1" onClick={() => { localStorage.setItem("consent", "yes"); setConsent("yes"); }}>Accept</button>
    <button className="rounded border px-3 py-1" onClick={() => { localStorage.setItem("consent", "no"); setConsent("no"); }}>Decline</button></div>);
}
