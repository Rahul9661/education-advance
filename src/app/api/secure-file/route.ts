import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { getSession } from "@/lib/auth"; import { signedUrl } from "@/lib/cloudinary";
import { Lesson, Enrollment, StudyMaterial } from "@/lib/models"; import { CFG } from "@/lib/adminConfig";
const go = (ref?: string) => ref ? NextResponse.redirect(ref.includes("|") ? signedUrl(ref) : ref) : NextResponse.json({ error: "No file" }, { status: 404 });
export async function GET(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const u = new URL(req.url); await connect(); const isAdmin = ["admin", "staff"].includes(s.role);
  try {
    const lid = u.searchParams.get("lesson");
    if (lid) {
      const l: any = await Lesson.findById(lid).lean(); if (!l) return go();
      if (!isAdmin && !l.freePreview && !(await Enrollment.exists({ student: s.id, course: l.course, status: "active" }))) return NextResponse.json({ error: "Not enrolled" }, { status: 403 });
      return go(l.mediaPublicId);
    }
    const mid = u.searchParams.get("material");
    if (mid) return go(((await StudyMaterial.findById(mid).lean()) as any)?.fileRef);
    const model = u.searchParams.get("model"), field = u.searchParams.get("field") || "";
    if (model && isAdmin && CFG[model] && ["fileRef", "publicId", "mediaPublicId", "resource"].includes(field)) return go(((await CFG[model].m.findById(u.searchParams.get("id")).lean()) as any)?.[field]);
  } catch {}
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
