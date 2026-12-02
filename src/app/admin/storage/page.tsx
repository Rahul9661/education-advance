import { redirect } from "next/navigation"; import { getSession } from "@/lib/auth"; import { connect } from "@/lib/db"; import { cloudinary } from "@/lib/cloudinary";
export const dynamic = "force-dynamic";
const mb = (b: number) => (b / 1048576).toFixed(2) + " MB";
export default async function Storage() {
  if ((await getSession())?.role !== "admin") redirect("/admin/analytics");
  let cl: any = null, clErr = "", counts: any = {}, recent: any[] = [];
  try { cl = await cloudinary.api.usage(); for (const t of ["image", "video", "raw"]) counts[t] = (await cloudinary.search.expression(`resource_type:${t}`).max_results(1).execute()).total_count;
    recent = (await cloudinary.search.expression("resource_type:image OR resource_type:video OR resource_type:raw").sort_by("created_at", "desc").max_results(10).execute()).resources; } catch (e: any) { clErr = e.message || "Cloudinary not configured"; }
  let db: any = null, cols: any[] = [], dbErr = "";
  try { const m: any = await connect(); const d = m.connection.db; db = await d.stats(); for (const c of await d.listCollections().toArray()) { try { const s = await d.command({ collStats: c.name }); cols.push({ n: c.name, count: s.count, size: s.size, storage: s.storageSize }); } catch {} } } catch (e: any) { dbErr = e.message; }
  return (<main className="space-y-6 p-6"><h1 className="text-2xl font-bold">Storage</h1>
    <section className="card"><h2 className="font-semibold">Cloudinary</h2>{clErr ? <p className="text-sm text-red-600">{clErr}</p> : <><p className="text-sm">Plan: {cl.plan}</p><p className="text-sm">Storage used: {cl.storage?.usage != null ? mb(cl.storage.usage) : "n/a"}{cl.storage?.used_percent != null && ` (${cl.storage.used_percent}% of quota)`}{cl.storage?.limit != null && ` · limit ${mb(cl.storage.limit)}`}</p>
      <p className="text-sm">Images: {counts.image} · Videos: {counts.video} · Documents: {counts.raw}</p><h3 className="mt-3 text-sm font-semibold">Recent uploads</h3>{recent.map((r) => <div key={r.asset_id} className="flex items-center gap-3 text-sm">{r.resource_type === "image" && r.type === "upload" && <img src={r.secure_url} alt="" className="h-10 w-10 rounded object-cover" loading="lazy" />}<span>{r.public_id} · {mb(r.bytes)} · {r.type}</span></div>)}</>}</section>
    <section className="card"><h2 className="font-semibold">MongoDB Atlas</h2>{dbErr ? <p className="text-sm text-red-600">{dbErr}</p> : <><p className="text-sm">Data: {mb(db.dataSize)} · Storage: {mb(db.storageSize)} · Collections: {db.collections} · Documents: {db.objects}</p><table className="mt-2 w-full text-left text-sm"><thead><tr><th>Collection</th><th>Docs</th><th>Size</th></tr></thead><tbody>{cols.map((c) => <tr key={c.n}><td>{c.n}</td><td>{c.count}</td><td>{mb(c.size)}</td></tr>)}</tbody></table></>}</section></main>);
}
