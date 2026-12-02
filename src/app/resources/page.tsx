import { connect } from "@/lib/db"; import { StudyMaterial } from "@/lib/models"; import { getSession } from "@/lib/auth";
export const dynamic = "force-dynamic";
export default async function Resources() {
  await connect(); const s = await getSession(); const m: any[] = await StudyMaterial.find().sort({ subject: 1 }).limit(200).lean();
  return (<main className="wrap max-w-4xl py-12"><h1 className="mb-1 text-4xl font-semibold">Study resources</h1>{!s && <p className="mb-4 text-sm">Log in to download files.</p>}
    {m.map((x) => <div key={String(x._id)} className="card mb-2 flex items-center justify-between"><div><p className="font-medium">{x.title}</p><p className="text-sm">{x.subject}</p></div>{s ? <a className="btn" href={`/api/secure-file?material=${x._id}`}>Download</a> : null}</div>)}</main>);
}
