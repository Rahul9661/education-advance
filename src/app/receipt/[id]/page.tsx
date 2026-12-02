import { notFound, redirect } from "next/navigation";
import { connect } from "@/lib/db"; import { Payment } from "@/lib/models"; import { getSession } from "@/lib/auth"; import { getSettings } from "@/lib/settings"; import PrintBtn from "@/components/PrintBtn";
export default async function Receipt({ params }: { params: { id: string } }) {
  const s = await getSession(); if (!s) redirect("/login"); await connect();
  const p: any = await Payment.findById(params.id).populate("course", "title").populate("student", "name email").lean().catch(() => null);
  if (!p || p.status === "created" || (!["admin", "staff"].includes(s.role) && String(p.student?._id) !== s.id)) notFound();
  const st = await getSettings();
  return (<main className="mx-auto max-w-xl space-y-3 px-6 py-10"><div className="card space-y-1"><h1 className="text-xl font-bold">{st.name || "Institute"} – Payment receipt</h1>{p.isDemo && <p className="text-xs font-bold text-amber">DEMO RECORD</p>}
    <p>Receipt: {String(p._id).slice(-8).toUpperCase()}</p><p>Student: {p.student?.name}</p><p>Course: {p.course?.title}</p><p>Amount: ₹{p.amount} ({p.status})</p><p>Order: {p.orderId}</p><p>Date: {new Date(p.createdAt).toDateString()}</p></div><PrintBtn /></main>);
}
