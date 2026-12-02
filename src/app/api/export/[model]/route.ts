import { connect } from "@/lib/db"; import { admin } from "@/lib/guard"; import { CFG } from "@/lib/adminConfig";
const esc = (v: any) => { let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
export async function GET(req: Request, { params }: { params: { model: string } }) {
  const c = CFG[params.model]; if (!c || !(await admin())) return new Response("Forbidden", { status: 403 });
  await connect(); const u = new URL(req.url); const f: any = { ...(c.filter || {}) };
  if (u.searchParams.get("from")) f.createdAt = { $gte: new Date(u.searchParams.get("from")!), ...(u.searchParams.get("to") ? { $lt: new Date(new Date(u.searchParams.get("to")!).getTime() + 864e5) } : {}) };
  const rows = await c.m.find(f).sort({ createdAt: -1 }).limit(20000).lean(); const cols = ["_id", ...c.cols, "isDemo", "createdAt"];
  const csv = [cols.join(","), ...rows.map((r: any) => cols.map((k) => esc(r[k])).join(","))].join("\n");
  return new Response(csv, { headers: { "Content-Type": "text/csv", "Content-Disposition": `attachment; filename=${params.model}.csv` } });
}
