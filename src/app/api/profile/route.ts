import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { getSession } from "@/lib/auth"; import { User } from "@/lib/models";
export async function PATCH(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const b = await req.json(); await connect();
  await User.updateOne({ _id: s.id }, { name: String(b.name || "").slice(0, 100) || s.name, phone: String(b.phone || "").slice(0, 20) });
  return NextResponse.json({ ok: true });
}
