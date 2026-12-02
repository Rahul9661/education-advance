import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { Admission, AnalyticsEvent } from "@/lib/models"; import { getSession } from "@/lib/auth";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const b = await req.json(); await connect();
  const a = await Admission.create({ student: s.id, course: b.courseId, fullName: String(b.fullName).slice(0, 100), qualification: String(b.qualification).slice(0, 200) });
  await AnalyticsEvent.create({ type: "admission_inquiry", path: "/courses" });
  return NextResponse.json({ id: a._id });
}
export async function PATCH(req: Request) {
  const s = await getSession(); if (!s || !["admin", "staff"].includes(s.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { id, status, notes } = await req.json(); await connect();
  return NextResponse.json(await Admission.findByIdAndUpdate(id, { status, notes }, { new: true }));
}
