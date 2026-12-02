import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { admin } from "@/lib/guard"; import { CFG, LAB, label } from "@/lib/adminConfig";
export async function GET(req: Request, { params }: { params: { model: string } }) {
  const c = CFG[params.model]; if (!c || !LAB[params.model]) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await connect(); const u = new URL(req.url); const q = (u.searchParams.get("q") || "").trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); const inc = u.searchParams.get("include") || "";
  const f: any = { ...(c.filter || {}) }; if (q) f.$or = LAB[params.model].map((k) => ({ [k]: { $regex: q, $options: "i" } }));
  const sel = LAB[params.model].join(" ") + " course"; const docs: any[] = await c.m.find(f).sort({ createdAt: -1 }).limit(200).select(sel).lean();
  if (/^[a-f0-9]{24}$/i.test(inc) && !docs.some((d) => String(d._id) === inc)) { const d: any = await c.m.findById(inc).select(sel).lean(); if (d) docs.unshift(d); }
  return NextResponse.json({ options: docs.map((d) => ({ id: String(d._id), label: label(params.model, d), course: d.course ? String(d.course) : undefined })) });
}
