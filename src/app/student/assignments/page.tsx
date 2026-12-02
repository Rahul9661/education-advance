import { connect } from "@/lib/db"; import { Enrollment, Assignment, Submission } from "@/lib/models"; import { getSession } from "@/lib/auth"; import SubmitForm from "./SubmitForm";
export const dynamic = "force-dynamic";
export default async function A() {
  const s = (await getSession())!; await connect();
  const courses = (await Enrollment.find({ student: s.id }).lean()).map((e: any) => e.course);
  const [as, subs]: any[] = await Promise.all([Assignment.find({ course: { $in: courses } }).lean(), Submission.find({ student: s.id }).lean()]);
  return (<main className="mx-auto max-w-4xl space-y-4 px-6 py-10"><h1 className="text-2xl font-bold">Assignments</h1>{as.length === 0 && <p>No assignments yet.</p>}{as.map((a: any) => { const sub = subs.find((x: any) => String(x.assignment) === String(a._id));
    return (<div key={String(a._id)} className="card"><h3 className="font-semibold">{a.title}</h3><p className="text-sm">{a.description}</p><p className="text-xs">Deadline: {a.deadline ? new Date(a.deadline).toDateString() : "none"}</p>
      {sub && <p className="mt-1 text-sm">Submitted. Marks: {sub.marks ?? "pending"} {sub.feedback && `· Feedback: ${sub.feedback}`}</p>}<SubmitForm id={String(a._id)} /></div>); })}</main>);
}
