"use client";
import { useEffect, useState } from "react";
export default function Pixel() {
  const [id, setId] = useState(""), [on, setOn] = useState(false), [msg, setMsg] = useState(""), [loaded, setLoaded] = useState<boolean | null>(null);
  useEffect(() => { fetch("/api/admin/pixel").then((r) => r.json()).then((j) => { setId(j.pixelId || ""); setOn(!!j.enabled); }); }, []);
  async function save() { const r = await fetch("/api/admin/pixel", { method: "POST", body: JSON.stringify({ pixelId: id, enabled: on }) }); setMsg(r.ok ? "Saved. Reload to apply." : (await r.json()).error); }
  return (<main className="max-w-xl space-y-4 p-6"><h1 className="text-2xl font-bold">Meta Pixel</h1>
    <div className="card space-y-3"><input className="input" placeholder="Pixel ID (digits only)" value={id} onChange={(e) => setId(e.target.value)} /><label className="flex gap-2 text-sm"><input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} /> Enable Pixel (loads only after visitor consent)</label><button className="btn" onClick={save}>Save</button>{msg && <p className="text-sm">{msg}</p>}</div>
    <div className="card space-y-2 text-sm"><p>Status: {on && id ? "Enabled" : "Disabled"} {id && `(ID ${id})`}</p><button className="btn" onClick={() => setLoaded(!!(window as any).fbq)}>Test on this page</button>{loaded !== null && <p>{loaded ? "Pixel script is loaded here." : "Pixel is not loaded here (not enabled, no consent given yet, or not saved)."} Confirm events in Meta Events Manager → Test events.</p>}
      <p>Events: PageView, ViewContent, Search, Contact, Lead (apply), EnrollNow (custom). Only page and course titles are sent. Never names, emails, phones, documents, payments or records. Events are de-duplicated per page.</p></div></main>);
}
