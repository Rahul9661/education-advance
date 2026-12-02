"use client";
import { useEffect, useState } from "react";
export default function StaffManager({ meId }: { meId: string }) {
  const [rows, setRows] = useState<any[]>([]), [msg, setMsg] = useState(""), [f, setF] = useState({ name: "", email: "", password: "", role: "staff" });
  const load = async () => { const r = await fetch("/api/admin/staff"); if (r.ok) setRows(await r.json()); }; useEffect(() => { load(); }, []);
  const call = async (url: string, method: string, body?: any) => { const r = await fetch(url, { method, body: body ? JSON.stringify(body) : undefined }); const j = await r.json(); setMsg(r.ok ? "Done" : j.error); await load(); return r.ok; };
  return (<main className="max-w-4xl space-y-6 p-6"><h1 className="text-3xl font-semibold">Staff accounts</h1>
    <p className="muted text-sm">Admins can manage everything including staff, Meta Pixel and storage. Staff can manage content, admissions, students, payment status and reports.</p>
    <form className="card grid gap-3 md:grid-cols-2" onSubmit={async (e) => { e.preventDefault(); if (await call("/api/admin/staff", "POST", f)) setF({ name: "", email: "", password: "", role: "staff" }); }}>
      <input className="input" placeholder="Full name" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /><input className="input" type="email" placeholder="Email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <input className="input" type="password" placeholder="Password (min 10 characters)" minLength={10} required value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <select className="input" value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}><option value="staff">Staff</option><option value="admin">Admin</option></select><button className="btn md:col-span-2">Create account</button></form>
    {msg && <p className="text-sm" role="status">{msg}</p>}
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-2">Name</th><th>Email</th><th>Role</th><th>Status</th><th /></tr></thead><tbody>{rows.map((u) => { const me = u._id === meId; return (<tr key={u._id} className="border-t" style={{ borderColor: "var(--line)" }}>
      <td className="p-2">{u.name}{me && " (you)"}</td><td>{u.email}</td>
      <td><select disabled={me} className="input !w-28 !py-1" value={u.role} onChange={(e) => call(`/api/admin/staff/${u._id}`, "PATCH", { role: e.target.value })}><option value="staff">Staff</option><option value="admin">Admin</option></select></td><td>{u.active ? "Active" : "Disabled"}</td>
      <td className="space-x-3 whitespace-nowrap">{!me && <button className="underline" onClick={() => call(`/api/admin/staff/${u._id}`, "PATCH", { active: !u.active })}>{u.active ? "Deactivate" : "Activate"}</button>}
        <button className="underline" onClick={() => { const p = prompt("New password (min 10 characters)"); if (p) call(`/api/admin/staff/${u._id}`, "PATCH", { password: p }); }}>Reset password</button>
        {!me && <button className="text-red-600 underline" onClick={() => confirm("Delete this account?") && call(`/api/admin/staff/${u._id}`, "DELETE")}>Delete</button>}</td></tr>); })}</tbody></table></div></main>);
}
