"use client";
import { useState } from "react";
export async function uploadFile(file: File, scope: "public" | "private" | "student") {
  const s = await (await fetch("/api/upload/sign", { method: "POST", body: JSON.stringify({ scope }) })).json();
  if (s.error) throw new Error(s.error);
  const fd = new FormData(); fd.append("file", file); fd.append("api_key", s.apiKey); fd.append("timestamp", String(s.timestamp)); fd.append("signature", s.signature); fd.append("type", s.type); fd.append("folder", s.folder);
  const r = await fetch(`https://api.cloudinary.com/v1_1/${s.cloud}/auto/upload`, { method: "POST", body: fd }); const j = await r.json();
  if (!r.ok) throw new Error(j.error?.message || "Upload failed");
  return { url: j.secure_url as string, ref: `${j.resource_type}|${j.type}|${j.public_id}` };
}
export default function UploadField({ scope, image, value, onDone }: { scope: "public" | "private" | "student"; image?: boolean; value?: string; onDone: (v: string) => void }) {
  const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  return (<div className="space-y-1"><input type="file" disabled={busy} className="text-sm" onChange={async (e) => {
    const f = e.target.files?.[0]; if (!f) return; setBusy(true); setErr("");
    try { const r = await uploadFile(f, scope); onDone(image ? r.url : r.ref); } catch (x: any) { setErr(x.message); } setBusy(false); }} />
    {busy && <p className="text-xs">Uploading…</p>}{err && <p className="text-xs text-red-600">{err}</p>}{value && !busy && <p className="truncate text-xs">Saved: {value.slice(0, 60)}</p>}</div>);
}
