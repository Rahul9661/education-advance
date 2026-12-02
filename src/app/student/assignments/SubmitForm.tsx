"use client";
import { useState } from "react"; import UploadField from "@/components/UploadField";
export default function SubmitForm({ id }: { id: string }) {
  const [text, setText] = useState(""); const [ref, setRef] = useState(""); const [msg, setMsg] = useState("");
  return (<div className="mt-3 space-y-2"><textarea className="input" rows={2} placeholder="Your answer (optional)" value={text} onChange={(e) => setText(e.target.value)} /><UploadField scope="student" value={ref} onDone={setRef} />
    <button className="btn" onClick={async () => { const r = await fetch("/api/submissions", { method: "POST", body: JSON.stringify({ assignmentId: id, text, ref }) }); setMsg(r.ok ? "Submitted" : (await r.json()).error); }}>Submit</button>{msg && <span className="ml-2 text-sm">{msg}</span>}</div>);
}
