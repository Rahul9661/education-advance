"use client";
import { useEffect, useState } from "react";
type O = { id: string; label: string; course?: string };
export default function RefSelect({ r, value, filter, onChange }: { r: string; value: string; filter?: string; onChange: (v: string) => void }) {
  const [q, setQ] = useState(""); const [opts, setOpts] = useState<O[]>([]);
  useEffect(() => { const t = setTimeout(async () => { try { const j = await (await fetch(`/api/admin/options/${r}?q=${encodeURIComponent(q)}&include=${value || ""}`)).json(); setOpts(j.options || []); } catch {} }, 250); return () => clearTimeout(t); }, [r, q, value]);
  const shown = filter ? opts.filter((o) => o.course === filter || o.id === value) : opts;
  return (<div className="space-y-1"><input className="input" placeholder="Type to search…" value={q} onChange={(e) => setQ(e.target.value)} />
    <select className="input" value={value || ""} onChange={(e) => onChange(e.target.value)}><option value="">— select —</option>{shown.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></div>);
}
