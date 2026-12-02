import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { Course } from "@/lib/models"; import { getSession } from "@/lib/auth";
export async function GET(req: Request) {
  await connect(); const u = new URL(req.url); const page = Math.max(1, Number(u.searchParams.get("page")) || 1);
  return NextResponse.json(await Course.find({ published: true }).skip((page - 1) * 12).limit(12).lean());
}
export async function POST(req: Request) {
  const s = await getSession(); if (!s || !["admin", "staff"].includes(s.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await connect(); const b = await req.json();
  return NextResponse.json(await Course.create({ title: b.title, slug: String(b.title).toLowerCase().replace(/\W+/g, "-"), category: b.category, description: b.description, duration: b.duration, fee: Number(b.fee) || 0, instructor: b.instructor }));
}
