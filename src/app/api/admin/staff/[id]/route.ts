import { NextResponse } from "next/server"; import bcrypt from "bcryptjs";
import { connect } from "@/lib/db"; import { superAdmin } from "@/lib/guard"; import { User } from "@/lib/models";
const bad = (m: string, s = 400) => NextResponse.json({ error: m }, { status: s });
async function lastAdmin(id: string) { return (await User.countDocuments({ role: "admin", active: true, _id: { $ne: id } })) === 0; }
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const me = await superAdmin(); if (!me) return bad("Forbidden", 403); await connect();
  const u: any = await User.findOne({ _id: params.id, role: { $in: ["admin", "staff"] } }).catch(() => null); if (!u) return bad("Not found", 404);
  const b = await req.json(); const upd: any = {};
  if (typeof b.active === "boolean" || b.role) {
    if (me.id === params.id) return bad("You cannot change your own role or status");
    if (u.role === "admin" && u.active && (b.active === false || b.role === "staff") && (await lastAdmin(params.id))) return bad("At least one active admin is required");
    if (typeof b.active === "boolean") upd.active = b.active; if (["admin", "staff"].includes(b.role)) upd.role = b.role;
  }
  if (b.password) { if (String(b.password).length < 10) return bad("Password must be at least 10 characters"); upd.passwordHash = await bcrypt.hash(String(b.password), 12); }
  await User.updateOne({ _id: params.id }, upd); return NextResponse.json({ ok: true });
}
export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const me = await superAdmin(); if (!me) return bad("Forbidden", 403); if (me.id === params.id) return bad("You cannot delete yourself"); await connect();
  const u: any = await User.findOne({ _id: params.id, role: { $in: ["admin", "staff"] } }).catch(() => null); if (!u) return bad("Not found", 404);
  if (u.role === "admin" && u.active && (await lastAdmin(params.id))) return bad("At least one active admin is required");
  await User.deleteOne({ _id: params.id }); return NextResponse.json({ ok: true });
}
