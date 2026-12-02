import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { admin } from "@/lib/guard"; import { CFG, pick } from "@/lib/adminConfig";
export async function PUT(req: Request, { params }: { params: { model: string; id: string } }) {
  const c = CFG[params.model]; if (!c) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try { await connect(); return NextResponse.json(await c.m.findOneAndUpdate({ _id: params.id, ...(c.filter || {}) }, pick(c, await req.json()), { new: true, runValidators: true })); }
  catch (e: any) { return NextResponse.json({ error: e.message?.slice(0, 200) || "Failed" }, { status: 400 }); }
}
export async function DELETE(_: Request, { params }: { params: { model: string; id: string } }) {
  const c = CFG[params.model]; if (!c || ["payments", "students"].includes(params.model)) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await connect(); await c.m.deleteOne({ _id: params.id }); return NextResponse.json({ ok: true });
}
