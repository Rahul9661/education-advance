import Link from "next/link";
import { connect } from "@/lib/db"; import { Enrollment, Admission, Payment, Certificate, Announcement, Event } from "@/lib/models"; import { getSession } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function Student() {
  const s = (await getSession())!; await connect();
  const [en, ad, pay, cert, an, ev]: any[] = await Promise.all([Enrollment.find({ student: s.id }).populate("course", "title").lean(), Admission.find({ student: s.id }).populate("course", "title").lean(), Payment.find({ student: s.id }).sort({ createdAt: -1 }).limit(20).lean(),
    Certificate.find({ student: s.id }).populate("course", "title").lean(), Announcement.find().sort({ createdAt: -1 }).limit(5).lean(), Event.find({ date: { $gte: new Date() } }).sort({ date: 1 }).limit(5).lean()]);
  const sec = (t: string, c: React.ReactNode) => <section className="card"><h2 className="mb-1 font-semibold">{t}</h2>{c}</section>;
  return (<main className="mx-auto max-w-5xl space-y-6 px-6 py-10"><h1 className="text-2xl font-bold">Welcome, {s.name}</h1>
    {sec("My courses", <>{en.length === 0 && <p className="text-sm">No enrollments yet. Browse courses to enroll.</p>}{en.map((e: any) => <p key={String(e._id)} className="text-sm"><Link className="underline" href={`/learn/${e.course?._id}`}>{e.course?.title}</Link> – {e.progress}% complete</p>)}</>)}
    {sec("My applications", ad.map((a: any) => <p key={String(a._id)} className="text-sm">{a.course?.title}: {a.status}</p>))}
    {sec("Payment history", pay.map((p: any) => <p key={String(p._id)} className="text-sm">₹{p.amount} – {p.status} {p.status === "paid" && <Link className="underline" href={`/receipt/${p._id}`}>Receipt</Link>}</p>))}
    {sec("Certificates", cert.length ? cert.map((c: any) => <p key={String(c._id)} className="text-sm">{c.course?.title} – {c.code}</p>) : <p className="text-sm">Complete a course to earn a certificate.</p>)}
    {sec("Announcements", an.map((a: any) => <p key={String(a._id)} className="text-sm"><b>{a.title}</b> {a.body}</p>))}
    {sec("Upcoming events", ev.map((e: any) => <p key={String(e._id)} className="text-sm">{e.title} – {new Date(e.date).toDateString()}</p>))}</main>);
}
