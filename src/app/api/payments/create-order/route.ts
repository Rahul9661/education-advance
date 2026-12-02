import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { Course, Payment, Enrollment } from "@/lib/models"; import { getSession } from "@/lib/auth";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  await connect(); const c: any = await Course.findById((await req.json()).courseId); if (!c || !c.published) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (c.enrollmentLimit > 0 && (await Enrollment.countDocuments({ course: c._id })) >= c.enrollmentLimit) return NextResponse.json({ error: "Course is full" }, { status: 409 });
  if (await Enrollment.exists({ student: s.id, course: c._id })) return NextResponse.json({ error: "Already enrolled" }, { status: 409 });
  if (!c.fee) { await Enrollment.create({ student: s.id, course: c._id }); return NextResponse.json({ free: true }); }
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const r = await fetch("https://api.razorpay.com/v1/orders", { method: "POST", headers: { Authorization: "Basic " + auth, "Content-Type": "application/json" }, body: JSON.stringify({ amount: c.fee * 100, currency: "INR", receipt: String(c._id).slice(-10) }) });
  if (!r.ok) return NextResponse.json({ error: "Payment gateway error" }, { status: 502 });
  const o = await r.json(); await Payment.create({ student: s.id, course: c._id, amount: c.fee, orderId: o.id });
  return NextResponse.json({ orderId: o.id, amount: o.amount, key: process.env.RAZORPAY_KEY_ID });
}
