"use client";
import { useEffect, useState } from "react"; import { GraduationCap } from "lucide-react";
export default function Login() {
  const [reg, setReg] = useState(false); const [err, setErr] = useState("");
  useEffect(() => { if (new URLSearchParams(location.search).get("mode") === "register") setReg(true); }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const d = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch(reg ? "/api/auth/register" : "/api/auth/login", { method: "POST", body: JSON.stringify(d) });
    const j = await r.json(); if (!r.ok) return setErr(j.error || "Failed");
    const next = new URLSearchParams(location.search).get("next"); location.href = next && next.startsWith("/") ? next : j.role === "student" ? "/student" : "/admin";
  }
  return (<main className="grid min-h-[80vh] md:grid-cols-2"><div className="relative hidden overflow-hidden p-12 text-white md:flex md:flex-col md:justify-end" style={{ background: "linear-gradient(150deg,#0F1E3A,#0F8B8D)" }}><div className="paper absolute inset-0 opacity-20" aria-hidden /><GraduationCap size={44} className="relative mb-4" /><p className="font-display relative max-w-sm text-3xl">One account for your application, lessons, fees and certificates.</p></div>
    <div className="flex items-center justify-center px-6 py-14"><div className="w-full max-w-sm"><h1 className="text-3xl font-semibold">{reg ? "Create your student account" : "Welcome back"}</h1><p className="muted mb-6 mt-1 text-sm">{reg ? "It takes less than a minute." : "Log in to continue learning."}</p>
      <form onSubmit={submit} className="space-y-3">{reg && <input name="name" placeholder="Full name" required className="input" />}<input name="email" type="email" placeholder="Email" required className="input" /><input name="password" type="password" placeholder="Password (min 8 characters)" minLength={8} required className="input" />
        {err && <p className="text-sm text-red-600" role="alert">{err}</p>}<button className="btn w-full">{reg ? "Create account" : "Log in"}</button></form>
      <button className="muted mt-4 text-sm underline" onClick={() => setReg(!reg)}>{reg ? "Already registered? Log in" : "New student? Create an account"}</button></div></div></main>);
}
