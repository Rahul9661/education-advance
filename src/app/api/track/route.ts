import { NextResponse } from "next/server"; import { connect } from "@/lib/db"; import { AnalyticsEvent } from "@/lib/models"; import { limited } from "@/lib/auth";
const OK = ["pageview", "course_view", "click", "lead", "admission_inquiry", "contact", "lesson_view", "search"];
export async function POST(req: Request) {
  if (limited("t:" + (req.headers.get("x-forwarded-for") || "ip"), 120)) return NextResponse.json({ ok: false }, { status: 429 });
  const b = await req.json(); if (!OK.includes(b.type)) return NextResponse.json({ ok: false }, { status: 400 });
  const ua = req.headers.get("user-agent") || ""; await connect(); // no names/emails/phones are ever stored here
  await AnalyticsEvent.create({ type: b.type, path: String(b.path || "").slice(0, 200), label: String(b.label || "").slice(0, 80), session: String(b.session || "").slice(0, 40), ref: String(b.ref || "direct").slice(0, 80), device: /mobile/i.test(ua) ? "mobile" : "desktop", browser: /edg/i.test(ua) ? "Edge" : /chrome/i.test(ua) ? "Chrome" : /firefox/i.test(ua) ? "Firefox" : /safari/i.test(ua) ? "Safari" : "Other" });
  return NextResponse.json({ ok: true });
}
