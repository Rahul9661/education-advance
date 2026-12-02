import { notFound, redirect } from "next/navigation";
import { connect } from "@/lib/db"; import { Course, CourseChapter, Lesson, Enrollment } from "@/lib/models"; import { getSession } from "@/lib/auth"; import Player from "./Player";
export const dynamic = "force-dynamic";
export default async function Learn({ params, searchParams }: { params: { courseId: string }; searchParams: { lesson?: string } }) {
  const s = await getSession(); if (!s) redirect("/login"); await connect();
  const c: any = await Course.findById(params.courseId).lean().catch(() => null); if (!c) notFound();
  const en: any = await Enrollment.findOne({ student: s.id, course: c._id }).lean(); const isAdmin = ["admin", "staff"].includes(s.role);
  const [chapters, lessons]: any = await Promise.all([CourseChapter.find({ course: c._id }).sort({ order: 1 }).lean(), Lesson.find({ course: c._id }).sort({ order: 1 }).lean()]);
  const preview = lessons.find((l: any) => String(l._id) === searchParams.lesson && l.freePreview);
  if (!en && !isAdmin && !preview) redirect(`/courses/${c.slug}`);
  const list = (en || isAdmin ? lessons : [preview]).map((l: any) => ({ id: String(l._id), title: l.title, type: l.type, content: l.type === "text" ? l.content : "", hasFile: !!l.mediaPublicId, chapter: String(l.chapter || "") }));
  return <Player courseId={String(c._id)} title={c.title} lessons={list} chapters={chapters.map((x: any) => ({ id: String(x._id), title: x.title }))} done={(en?.completedLessons || []).map(String)} progress={en?.progress || 0} canTrack={!!en} start={searchParams.lesson} />;
}
