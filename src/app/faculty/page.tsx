import { connect } from "@/lib/db"; import { Teacher } from "@/lib/models";
export const dynamic = "force-dynamic";
const init = (n: string) => n.split(" ").map((x) => x[0]).slice(0, 2).join("");
export default async function Faculty() {
  await connect(); const t: any[] = await Teacher.find().limit(60).lean();
  return (<main className="wrap py-12"><h1 className="text-4xl font-semibold">Our faculty</h1><p className="muted mb-8 mt-2">Experienced teachers who know their subject and their students.</p><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{t.map((x) => (
    <div key={String(x._id)} className="card flex gap-4">{x.image ? <img src={x.image} alt={x.name} loading="lazy" className="h-20 w-20 shrink-0 rounded-full object-cover" /> : <div className="font-display flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-2xl text-white" style={{ background: "linear-gradient(135deg,#0F8B8D,#0F1E3A)" }}>{init(x.name)}</div>}
      <div><h3 className="font-display text-lg font-semibold">{x.name}</h3><p className="muted text-sm">{x.qualification} · {x.experience}</p><p className="mt-1 text-sm">{(x.subjects || []).join(", ")}</p>{(x.courses || []).length > 0 && <p className="muted text-xs">Teaches: {x.courses.join(", ")}</p>}</div></div>))}</div></main>);
}
