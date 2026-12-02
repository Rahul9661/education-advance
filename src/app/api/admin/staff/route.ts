import { NextResponse } from "next/server"; import bcrypt from "bcryptjs"; import { z } from "zod";
import { connect } from "@/lib/db"; import { superAdmin } from "@/lib/guard"; import { User } from "@/lib/models";
export async function GET() {
  if (!(await superAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 }); await connect();
  return NextResponse.json(await User.find({ role: { $in: ["admin", "staff"] } }).sort({ createdAt: -1 }).lean());
}
export async function POST(req: Request) {
  if (!(await superAdmin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const p = z.object({ name: z.string().min(2).max(100), email: z.string().email(), password: z.string().min(10).max(100), role: z.enum(["admin", "staff"]) }).safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Name, valid email and a password of at least 10 characters are required" }, { status: 400 });
  await connect(); if (await User.findOne({ email: p.data.email.toLowerCase() })) return NextResponse.json({ error: "Email already in use" }, { status: 409 });
  const u = await User.create({ name: p.data.name, email: p.data.email, role: p.data.role, passwordHash: await bcrypt.hash(p.data.password, 12) });
  return NextResponse.json({ id: u._id });
}
