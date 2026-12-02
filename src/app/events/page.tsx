import { connect } from "@/lib/db"; import { Event, Announcement } from "@/lib/models";
export const dynamic = "force-dynamic";
export default async function Events() {
  await connect(); const [e, a]: any[] = await Promise.all([Event.find().sort({ date: 1 }).limit(30).lean(), Announcement.find().sort({ createdAt: -1 }).limit(30).lean()]);
  return (<main className="wrap grid gap-10 py-12 md:grid-cols-2"><section><h1 className="mb-3 text-3xl font-semibold">Upcoming events</h1>{e.map((x: any) => <div key={String(x._id)} className="card mb-3"><h3 className="font-semibold">{x.title}</h3><p className="text-sm">{x.date && new Date(x.date).toDateString()} · {x.location}</p><p className="text-sm">{x.description}</p></div>)}</section>
    <section><h2 className="mb-3 text-3xl font-semibold">Announcements</h2>{a.map((x: any) => <div key={String(x._id)} className="card mb-3"><h3 className="font-semibold">{x.title}</h3><p className="text-sm">{x.body}</p></div>)}</section></main>);
}
