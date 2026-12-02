"use client";
import { useState } from "react"; import { trackEvent } from "@/lib/track";
type L = { id: string; title: string; type: string; content: string; hasFile: boolean; chapter: string };
export default function Player({ courseId, title, lessons, chapters, done, progress, canTrack, start }: { courseId: string; title: string; lessons: L[]; chapters: { id: string; title: string }[]; done: string[]; progress: number; canTrack: boolean; start?: string }) {
  const [cur, setCur] = useState<L | undefined>(lessons.find((l) => l.id === start) || lessons[0]); const [d, setD] = useState(done); const [p, setP] = useState(progress);
  function open(l: L) { setCur(l); trackEvent("lesson_view", { label: l.title }); }
  async function complete() { const r = await fetch("/api/progress", { method: "POST", body: JSON.stringify({ courseId, lessonId: cur!.id }) }); if (r.ok) { setP((await r.json()).progress); setD([...d, cur!.id]); } }
  const src = cur ? `/api/secure-file?lesson=${cur.id}` : "";
  return (<main className="mx-auto grid max-w-6xl gap-6 px-6 py-8 md:grid-cols-[18rem_1fr]">
    <aside className="card h-fit"><h1 className="font-semibold">{title}</h1><div className="my-2 h-2 rounded bg-slate-200"><div className="h-2 rounded bg-teal" style={{ width: p + "%" }} /></div><p className="mb-3 text-xs">{p}% complete</p>
      {(chapters.length ? chapters : [{ id: "", title: "Lessons" }]).map((ch) => <div key={ch.id} className="mb-2"><p className="text-xs font-semibold">{ch.title}</p>
        {lessons.filter((l) => !ch.id || l.chapter === ch.id).map((l) => <button key={l.id} onClick={() => open(l)} className={"block w-full text-left text-sm " + (cur?.id === l.id ? "font-bold" : "")}>{d.includes(l.id) ? "✓ " : "• "}{l.title}</button>)}</div>)}</aside>
    <section className="card">{!cur ? <p>No lessons yet.</p> : <><h2 className="mb-3 text-xl font-semibold">{cur.title}</h2>
      {cur.type === "video" && cur.hasFile && <video key={cur.id} controls controlsList="nodownload" className="w-full rounded" src={src} />}
      {cur.type === "pdf" && cur.hasFile && <a className="btn" href={src} target="_blank">Open PDF</a>}
      {cur.content && <p className="whitespace-pre-wrap">{cur.content}</p>}
      {canTrack && !d.includes(cur.id) && <button className="btn mt-4" onClick={complete}>Mark as complete</button>}</>}</section></main>);
}
