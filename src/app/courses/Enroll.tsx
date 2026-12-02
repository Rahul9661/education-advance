"use client";
import { useState } from "react"; import { trackEvent } from "@/lib/track";
declare global { interface Window { Razorpay: any } }
export default function Enroll({ courseId, title }: { courseId: string; title?: string; loggedIn?: boolean }) {
  const [msg, setMsg] = useState("");
  async function apply() {
    const r = await fetch("/api/admissions", { method: "POST", body: JSON.stringify({ courseId, fullName: prompt("Full name") || "", qualification: prompt("Highest qualification") || "" }) });
    setMsg(r.ok ? "Application submitted" : "Log in first, then apply");
    if (r.ok) { trackEvent("admission_inquiry", { label: title, pixel: "Lead" }); }
  }
  async function pay() {
    trackEvent("click", { label: "EnrollNow", pixel: "custom:EnrollNow" });
    const r = await fetch("/api/payments/create-order", { method: "POST", body: JSON.stringify({ courseId }) }); const o = await r.json();
    if (!r.ok) return setMsg(r.status === 401 ? "Log in first, then enroll" : o.error);
    if (o.free) return setMsg("Enrolled. Open My courses in your dashboard.");
    await new Promise((res) => { const s = document.createElement("script"); s.src = "https://checkout.razorpay.com/v1/checkout.js"; s.onload = res; document.body.appendChild(s); });
    new window.Razorpay({ key: o.key, amount: o.amount, currency: "INR", order_id: o.orderId, name: "Enrollment",
      handler: async (resp: any) => { const v = await fetch("/api/payments/verify", { method: "POST", body: JSON.stringify(resp) }); setMsg(v.ok ? "Payment verified. You are enrolled." : "Verification failed"); } }).open();
  }
  return (<div className="mt-3 flex flex-wrap gap-2"><button onClick={apply} className="btn btn-ghost">Apply now</button><button onClick={pay} className="btn btn-gold">Enroll now</button>{msg && <span className="self-center text-xs">{msg}</span>}</div>);
}
