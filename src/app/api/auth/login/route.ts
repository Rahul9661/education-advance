import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connect } from "@/lib/db"; import { User } from "@/lib/models";
import { signToken, cookieOpts, limited } from "@/lib/auth";
export async function POST(req: Request) {
  if (limited("login:" + (req.headers.get("x-forwarded-for") || "ip"), 10)) return NextResponse.json({ error: "Too many attempts" }, { status: 429 });
  const { email, password } = await req.json(); await connect();
  const u = await User.findOne({ email: String(email).toLowerCase() }).select("+passwordHash");
  if (!u || !u.active || !(await bcrypt.compare(String(password), u.passwordHash))) return NextResponse.json({ error: "Wrong email or password" }, { status: 401 });
  const res = NextResponse.json({ role: u.role });
  res.cookies.set("session", await signToken({ id: String(u._id), role: u.role, name: u.name }), cookieOpts); return res;
}
