import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { admin } from "@/lib/guard"; import { CFG, LAB, label, pick } from "@/lib/adminConfig";
export async function GET(req: Request, { params }: { params: { model: string } }) {
  const c = CFG[params.model]; if (!c) return NextResponse.json({ error: "Unknown" }, { status: 404 });
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  await connect(); const u = new URL(req.url); const page = Math.max(1, Number(u.searchParams.get("page")) || 1);
  const q = (u.searchParams.get("q") || "").trim().slice(0, 60).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const f: any = { ...(c.filter || {}) }; if (q && c.s.length) f.$or = c.s.map((k) => ({ [k]: { $regex: q, $options: "i" } }));
  const [total, rows] = await Promise.all([c.m.countDocuments(f), c.m.find(f).sort({ createdAt: -1 }).skip((page - 1) * 20).limit(20).lean()]);
  for (const [col, key] of Object.entries(c.refs || {})) {
    const ids = Array.from(new Set(rows.map((r: any) => r[col]).filter(Boolean).map(String))); if (!ids.length || !LAB[key]) continue;
    const docs: any[] = await CFG[key].m.find({ _id: { $in: ids } }).select(LAB[key].join(" ")).lean(); const mp = new Map(docs.map((d) => [String(d._id), label(key, d)]));
    rows.forEach((r: any) => { r[col + "__l"] = mp.get(String(r[col])); });
  }
  return NextResponse.json({ total, rows });
}
export async function POST(req: Request, { params }: { params: { model: string } }) {
  const c = CFG[params.model]; if (!c || c.create === false) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  try { await connect(); const d = pick(c, await req.json()); c.pre?.(d); return NextResponse.json(await c.m.create(d)); }
  catch (e: any) { return NextResponse.json({ error: e.message?.slice(0, 200) || "Failed" }, { status: 400 }); }
}
