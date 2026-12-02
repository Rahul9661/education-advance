import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const key = () => new TextEncoder().encode(process.env.JWT_SECRET || "");
export async function signToken(p: { id: string; role: string; name: string }) {
  return new SignJWT(p).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
}
export async function verifyToken(t: string) {
  try { return (await jwtVerify(t, key())).payload as { id: string; role: string; name: string }; } catch { return null; }
}
export async function getSession() {
  const t = cookies().get("session")?.value;
  return t ? verifyToken(t) : null;
}
export const cookieOpts = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, path: "/", maxAge: 604800 };
// Simple in-memory limiter (per instance). Use Upstash/Redis for strict limits on Vercel.
const hits = new Map<string, { n: number; t: number }>();
export function limited(k: string, max = 10, win = 60000) {
  const now = Date.now(); const h = hits.get(k);
  if (!h || now - h.t > win) { hits.set(k, { n: 1, t: now }); return false; }
  return ++h.n > max;
}
