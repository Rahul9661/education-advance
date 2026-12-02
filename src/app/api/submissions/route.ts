import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { getSession } from "@/lib/auth"; import { Assignment, Enrollment, Submission } from "@/lib/models";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { assignmentId, text, ref } = await req.json(); await connect();
  const a: any = await Assignment.findById(assignmentId).lean(); if (!a) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!(await Enrollment.exists({ student: s.id, course: a.course }))) return NextResponse.json({ error: "Not enrolled" }, { status: 403 });
  if (a.deadline && new Date(a.deadline) < new Date()) return NextResponse.json({ error: "Deadline passed" }, { status: 400 });
  if (ref && !String(ref).startsWith(`raw|authenticated|student/${s.id}/`) && !String(ref).startsWith(`image|authenticated|student/${s.id}/`)) return NextResponse.json({ error: "Bad file" }, { status: 400 });
  await Submission.findOneAndUpdate({ assignment: assignmentId, student: s.id }, { text: String(text || "").slice(0, 5000), fileRef: ref || undefined }, { upsert: true });
  return NextResponse.json({ ok: true });
}
