"use client";
import { useState } from "react"; import UploadField from "@/components/UploadField";
export default function ProfileForm({ name, phone }: { name: string; phone: string }) {
  const [n, setN] = useState(name), [p, setP] = useState(phone), [msg, setMsg] = useState(""), [type, setType] = useState("ID proof");
  return (<><div className="card space-y-3"><input className="input" value={n} onChange={(e) => setN(e.target.value)} /><input className="input" placeholder="Phone" value={p} onChange={(e) => setP(e.target.value)} />
    <button className="btn" onClick={async () => { const r = await fetch("/api/profile", { method: "PATCH", body: JSON.stringify({ name: n, phone: p }) }); setMsg(r.ok ? "Saved" : "Failed"); }}>Save profile</button>{msg && <span className="ml-2 text-sm">{msg}</span>}</div>
    <div className="card space-y-2"><h2 className="font-semibold">Upload a document (private)</h2><select className="input" value={type} onChange={(e) => setType(e.target.value)}><option>ID proof</option><option>Marksheet</option><option>Photo</option><option>Other</option></select>
      <UploadField scope="student" onDone={async (ref) => { const r = await fetch("/api/documents", { method: "POST", body: JSON.stringify({ ref, type }) }); setMsg(r.ok ? "Document saved. Refresh to see it." : "Failed"); }} /></div></>);
}
