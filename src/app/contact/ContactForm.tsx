"use client";
import { useState } from "react"; import { trackEvent } from "@/lib/track";
export default function ContactForm() {
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = e.currentTarget; const r = await fetch("/api/contact", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(f))) });
    if (r.ok) { f.reset(); setMsg("Thanks! We will contact you soon."); trackEvent("contact", { pixel: "Contact" }); } else setMsg((await r.json()).error); }
  return (<form onSubmit={submit} className="card space-y-3"><input name="name" placeholder="Name" required className="input" /><input name="email" type="email" placeholder="Email" required className="input" /><input name="phone" placeholder="Phone (optional)" className="input" /><textarea name="message" placeholder="How can we help?" required minLength={5} className="input" rows={4} /><button className="btn">Send message</button>{msg && <p className="text-sm">{msg}</p>}</form>);
}
