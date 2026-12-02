import { NextResponse } from "next/server";
import { connect } from "@/lib/db"; import { getSession } from "@/lib/auth"; import { Enrollment, Lesson, Certificate } from "@/lib/models";
export async function POST(req: Request) {
  const s = await getSession(); if (!s) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { courseId, lessonId } = await req.json(); await connect();
  const en: any = await Enrollment.findOne({ student: s.id, course: courseId, status: "active" }); if (!en) return NextResponse.json({ error: "Not enrolled" }, { status: 403 });
  const l = await Lesson.findOne({ _id: lessonId, course: courseId }); if (!l) return NextResponse.json({ error: "Not found" }, { status: 404 });
  await Enrollment.updateOne({ _id: en._id }, { $addToSet: { completedLessons: l._id } });
  const total = await Lesson.countDocuments({ course: courseId }); const e2: any = await Enrollment.findById(en._id);
  const progress = Math.min(100, Math.round((e2.completedLessons.length / Math.max(total, 1)) * 100));
  await Enrollment.updateOne({ _id: en._id }, { progress, ...(progress === 100 ? { status: "completed" } : {}) });
  if (progress === 100 && !(await Certificate.exists({ student: s.id, course: courseId }))) await Certificate.create({ student: s.id, course: courseId, code: "CERT-" + Math.random().toString(36).slice(2, 8).toUpperCase() });
  return NextResponse.json({ progress });
}
