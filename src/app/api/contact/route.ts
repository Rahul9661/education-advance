import { NextResponse } from "next/server"; import { z } from "zod";
import { connect } from "@/lib/db"; import { ContactMessage, AnalyticsEvent } from "@/lib/models"; import { limited } from "@/lib/auth";
export async function POST(req: Request) {
  if (limited("c:" + (req.headers.get("x-forwarded-for") || "ip"), 5)) return NextResponse.json({ error: "Too many messages" }, { status: 429 });
  const p = z.object({ name: z.string().min(2).max(100), email: z.string().email(), phone: z.string().max(20).optional(), message: z.string().min(5).max(3000) }).safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Please fill all fields correctly" }, { status: 400 });
  await connect(); await ContactMessage.create(p.data); await AnalyticsEvent.create({ type: "contact", path: "/contact" });
  return NextResponse.json({ ok: true });
}
