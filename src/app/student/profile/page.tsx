import { connect } from "@/lib/db"; import { User, StudentDocument } from "@/lib/models"; import { getSession } from "@/lib/auth"; import ProfileForm from "./ProfileForm";
export const dynamic = "force-dynamic";
export default async function P() {
  const s = (await getSession())!; await connect(); const [u, d]: any[] = await Promise.all([User.findById(s.id).lean(), StudentDocument.find({ student: s.id }).lean()]);
  return (<main className="mx-auto max-w-2xl space-y-6 px-6 py-10"><h1 className="text-2xl font-bold">Profile & documents</h1><ProfileForm name={u.name} phone={u.phone || ""} /><section className="card"><h2 className="font-semibold">Uploaded documents</h2>{d.map((x: any) => <p key={String(x._id)} className="text-sm">{x.type}</p>)}</section></main>);
}
