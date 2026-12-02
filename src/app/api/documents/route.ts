import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { getSession } from "@/lib/auth"; import { StudentDocument } from "@/lib/models";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { ref, type } = await req.json();
  if (!new RegExp(`^(image|raw)\\|authenticated\\|student/${s.id}/[\\w./-]+$`).test(String(ref))) return NextResponse.json({ error: "Bad file" }, { status: 400 });
  await connect(); await StudentDocument.create({ student: s.id, publicId: ref, type: String(type || "document").slice(0, 60) });
  return NextResponse.json({ ok: true });
}
