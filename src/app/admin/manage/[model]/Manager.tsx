"use client";
import { useCallback, useEffect, useState } from "react"; import UploadField from "@/components/UploadField"; import RefSelect from "@/components/RefSelect";
type F = { k: string; l: string; t: string; o?: string[]; r?: string; dep?: string };
export default function Manager({ model, fields, cols, canCreate, links }: { model: string; fields: F[]; cols: string[]; canCreate: boolean; links: { l: string; href: string }[] }) {
  const [rows, setRows] = useState<any[]>([]), [total, setTotal] = useState(0), [page, setPage] = useState(1), [q, setQ] = useState(""), [edit, setEdit] = useState<any>(null), [err, setErr] = useState("");
  const load = useCallback(async () => { const j = await (await fetch(`/api/admin/${model}?page=${page}&q=${encodeURIComponent(q)}`)).json(); setRows(j.rows || []); setTotal(j.total || 0); }, [model, page, q]);
  useEffect(() => { load(); }, [load]);
  const open = (r: any) => { const e: any = { _id: r?._id }; fields.forEach((f) => { const v = r?.[f.k]; e[f.k] = Array.isArray(v) ? v.join(", ") : f.t === "date" && v ? String(v).slice(0, 10) : v ?? (f.t === "boolean" ? false : ""); }); setEdit(e); setErr(""); };
  async function save() { const r = await fetch(`/api/admin/${model}${edit._id ? "/" + edit._id : ""}`, { method: edit._id ? "PUT" : "POST", body: JSON.stringify(edit) }); const j = await r.json(); if (!r.ok) return setErr(j.error || "Failed"); setEdit(null); load(); }
  async function del(id: string) { if (!confirm("Delete this record?")) return; await fetch(`/api/admin/${model}/${id}`, { method: "DELETE" }); load(); }
  const show = (v: any) => typeof v === "boolean" ? (v ? "Yes" : "No") : v == null ? "" : String(v).slice(0, 60);
  return (<div className="space-y-4"><div className="flex flex-wrap gap-2"><input className="input max-w-xs" placeholder="Search" value={q} onChange={(e) => { setPage(1); setQ(e.target.value); }} />{canCreate && <button className="btn" onClick={() => open(null)}>Add new</button>}<a className="btn bg-teal" href={`/api/export/${model}`}>Export CSV</a></div>
    {edit && <div className="card space-y-3">{fields.map((f) => <label key={f.k} className="block text-sm"><span className="font-medium">{f.l}</span>
      {f.t === "textarea" ? <textarea className="input" rows={4} value={edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.value })} />
        : f.t === "ref" ? <RefSelect r={f.r!} value={edit[f.k]} filter={f.dep ? edit[f.dep] : undefined} onChange={(v) => setEdit({ ...edit, [f.k]: v })} />
        : f.t === "boolean" ? <input type="checkbox" className="ml-2" checked={!!edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.checked })} />
        : f.t === "select" ? <select className="input" value={edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.value })}><option value=""></option>{f.o!.map((o) => <option key={o}>{o}</option>)}</select>
        : f.t === "image" || f.t === "file" ? <UploadField scope={f.t === "image" ? "public" : "private"} image={f.t === "image"} value={edit[f.k]} onDone={(v) => setEdit({ ...edit, [f.k]: v })} />
        : <input className="input" type={f.t === "number" ? "number" : f.t === "date" ? "date" : "text"} value={edit[f.k]} onChange={(e) => setEdit({ ...edit, [f.k]: e.target.value })} />}</label>)}
      {err && <p className="text-sm text-red-600">{err}</p>}<div className="flex gap-2"><button className="btn" onClick={save}>Save</button><button className="btn bg-slate-500" onClick={() => setEdit(null)}>Cancel</button></div></div>}
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{cols.map((c) => <th key={c} className="p-2">{c}</th>)}<th /></tr></thead><tbody>{rows.map((r) => <tr key={r._id} className="border-t dark:border-slate-800">{cols.map((c) => <td key={c} className="p-2">{show(r[c + "__l"] ?? r[c])}{c === cols[0] && r.isDemo && <span className="ml-1 text-xs text-amber">DEMO</span>}</td>)}
      <td className="space-x-2 whitespace-nowrap p-2">{fields.length > 0 && <button className="underline" onClick={() => open(r)}>Edit</button>}{links.map((l) => <a key={l.l} className="underline" target="_blank" href={l.href.replace("{id}", r._id)}>{l.l}</a>)}{!["payments", "students"].includes(model) && <button className="text-red-600 underline" onClick={() => del(r._id)}>Delete</button>}</td></tr>)}</tbody></table></div>
    <div className="flex items-center gap-3 text-sm"><button disabled={page < 2} onClick={() => setPage(page - 1)} className="btn">Prev</button><span>Page {page} · {total} records</span><button disabled={page * 20 >= total} onClick={() => setPage(page + 1)} className="btn">Next</button></div></div>);
}
