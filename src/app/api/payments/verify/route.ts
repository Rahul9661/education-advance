import { NextResponse } from "next/server"; import crypto from "crypto";
import { connect } from "@/lib/db"; import { Payment, Enrollment } from "@/lib/models"; import { getSession } from "@/lib/auth";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: sig } = await req.json();
  const exp = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET!).update(`${o}|${p}`).digest("hex");
  const ok = typeof sig === "string" && exp.length === sig.length && crypto.timingSafeEqual(Buffer.from(exp), Buffer.from(sig));
  await connect(); const pay = await Payment.findOne({ orderId: o, student: s.id });
  if (!pay) return NextResponse.json({ error: "Unknown order" }, { status: 404 });
  if (!ok) { pay.status = "failed"; await pay.save(); return NextResponse.json({ error: "Bad signature" }, { status: 400 }); }
  pay.status = "paid"; pay.paymentId = p; await pay.save();
  await Enrollment.updateOne({ student: s.id, course: pay.course }, { $setOnInsert: { progress: 0 } }, { upsert: true });
  return NextResponse.json({ ok: true });
}
