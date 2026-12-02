import { NextResponse } from "next/server";
import { cloudinary } from "@/lib/cloudinary"; import { getSession, limited } from "@/lib/auth";
// Browser uploads directly to Cloudinary (Vercel body limit is 4.5 MB), using a server-made signature.
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  if (limited("up:" + s.id, 30)) return NextResponse.json({ error: "Too many uploads" }, { status: 429 });
  const { scope } = await req.json(); let type = "upload", folder = "public";
  if (scope === "public" || scope === "private") { if (!["admin", "staff"].includes(s.role)) return NextResponse.json({ error: "Forbidden" }, { status: 403 }); if (scope === "private") { type = "authenticated"; folder = "private"; } }
  else if (scope === "student") { type = "authenticated"; folder = `student/${s.id}`; } else return NextResponse.json({ error: "Bad scope" }, { status: 400 });
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request({ timestamp, type, folder }, process.env.CLOUDINARY_API_SECRET!);
  return NextResponse.json({ timestamp, type, folder, signature, apiKey: process.env.CLOUDINARY_API_KEY, cloud: process.env.CLOUDINARY_CLOUD_NAME });
}
