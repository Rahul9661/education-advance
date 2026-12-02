const seen = new Set<string>();
export function sessionId() {
  try { let s = localStorage.getItem("sid"); if (!s) { s = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("sid", s); } return s; } catch { return "anon"; }
}
// pixel: Meta event name ("custom:Name" for custom events). Only non-personal labels are sent.
export function trackEvent(type: string, o: { label?: string; pixel?: string; once?: boolean } = {}) {
  const k = type + ":" + (o.label || "") + ":" + location.pathname;
  if (type === "pageview" || o.once) { if (seen.has(k)) return; seen.add(k); }
  const ref = document.referrer ? new URL(document.referrer).hostname : "direct";
  fetch("/api/track", { method: "POST", keepalive: true, body: JSON.stringify({ type, label: o.label, path: location.pathname, session: sessionId(), ref: ref === location.hostname ? "internal" : ref }) });
  const fb = (window as any).fbq;
  if (o.pixel && fb) o.pixel.startsWith("custom:") ? fb("trackCustom", o.pixel.slice(7)) : fb("track", o.pixel, o.label ? { content_name: o.label } : undefined);
}
