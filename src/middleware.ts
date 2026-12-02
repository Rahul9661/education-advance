import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
export async function middleware(req: NextRequest) {
  const p = req.nextUrl.pathname;
  const t = req.cookies.get("session")?.value;
  let role: string | null = null;
  try { if (t) role = (await jwtVerify(t, new TextEncoder().encode(process.env.JWT_SECRET || ""))).payload.role as string; } catch {}
  const deny = () => NextResponse.redirect(new URL("/login?next=" + p, req.url));
  if (p.startsWith("/admin") && !["admin", "staff"].includes(role || "")) return deny();
  if (p.startsWith("/student") && !role) return deny();
  return NextResponse.next();
}
export const config = { matcher: ["/admin/:path*", "/student/:path*"] };
