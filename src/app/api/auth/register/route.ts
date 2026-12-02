import { NextResponse } from "next/server";
import bcrypt from "bcryptjs"; import { z } from "zod";
import { connect } from "@/lib/db"; import { User } from "@/lib/models";
import { signToken, cookieOpts, limited } from "@/lib/auth";
export async function POST(req: Request) {
  if (limited("reg:" + (req.headers.get("x-forwarded-for") || "ip"), 5)) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  const p = z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(8) }).safeParse(await req.json());
  if (!p.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  await connect();
  if (await User.findOne({ email: p.data.email.toLowerCase() })) return NextResponse.json({ error: "Email already registered" }, { status: 409 });
  const u = await User.create({ name: p.data.name, email: p.data.email, passwordHash: await bcrypt.hash(p.data.password, 12), role: "student" });
  const res = NextResponse.json({ role: "student" });
  res.cookies.set("session", await signToken({ id: String(u._id), role: "student", name: u.name }), cookieOpts); return res;
}
