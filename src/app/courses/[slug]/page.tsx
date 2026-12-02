import { notFound } from "next/navigation"; import Link from "next/link";
import { connect } from "@/lib/db"; import { Course, CourseChapter, Lesson, Enrollment } from "@/lib/models"; import { getSession } from "@/lib/auth";
import Enroll from "../Enroll"; import TrackOnce from "@/components/TrackOnce";
export const dynamic = "force-dynamic";
export default async function CoursePage({ params }: { params: { slug: string } }) {
  await connect(); const c: any = await Course.findOne({ slug: params.slug, published: true }).lean(); if (!c) notFound();
  Course.updateOne({ _id: c._id }, { $inc: { views: 1 } }).exec();
  const s = await getSession();
  const [chapters, lessons, enrolled]: any = await Promise.all([CourseChapter.find({ course: c._id }).sort({ order: 1 }).lean(), Lesson.find({ course: c._id }).sort({ order: 1 }).select("title type chapter freePreview").lean(), s ? Enrollment.exists({ student: s.id, course: c._id }) : null]);
  return (<main className="wrap max-w-4xl space-y-6 py-12"><TrackOnce type="course_view" label={c.title} pixel="ViewContent" />
    {c.image && <img src={c.image} alt={c.title} className="h-56 w-full rounded-xl object-cover" loading="lazy" />}
    <h1 className="text-4xl font-semibold">{c.title}</h1><p>{c.description}</p>
    <div className="card text-sm">Duration: {c.duration} · Fee: ₹{c.fee} · Eligibility: {c.eligibility || "Open"} · Instructor: {c.instructor}</div>
    {c.syllabus && <section><h2 className="font-semibold">Syllabus</h2><p className="whitespace-pre-wrap text-sm">{c.syllabus}</p></section>}
    <section><h2 className="mb-2 font-semibold">Lessons</h2>{(chapters.length ? chapters : [{ _id: null, title: "Lessons" }]).map((ch: any) => (<div key={String(ch._id)} className="mb-3"><p className="text-sm font-medium">{ch.title}</p>
      {lessons.filter((l: any) => !ch._id || String(l.chapter) === String(ch._id)).map((l: any) => <p key={String(l._id)} className="text-sm">• {l.title} ({l.type}){l.freePreview && <Link className="ml-2 underline" href={`/learn/${c._id}?lesson=${l._id}`}>Free preview</Link>}</p>)}</div>))}</section>
    {enrolled ? <Link className="btn" href={`/learn/${c._id}`}>Continue learning</Link> : <Enroll courseId={String(c._id)} title={c.title} />}</main>);
}
