"use client";
import Link from "next/link"; import { motion, useReducedMotion } from "framer-motion"; import { CheckCircle2 } from "lucide-react";
const ROWS = [["Python Programming", 72], ["Class 12 Physics", 48], ["Spoken English", 91]] as const;
export default function Hero({ tagline }: { tagline: string }) {
  const rm = useReducedMotion(); const up = (d: number) => rm ? {} : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: "easeOut" as const } };
  return (<section className="relative overflow-hidden"><div className="paper absolute inset-0" aria-hidden />
    <div className="wrap relative grid items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
      <div><motion.p {...up(0)} className="muted mb-4 text-sm font-medium">Admissions open for the new session</motion.p>
        <motion.h1 {...up(0.08)} className="text-5xl font-semibold leading-[1.04] md:text-6xl">Apply online, learn at your pace, finish with a certificate.</motion.h1>
        <motion.p {...up(0.16)} className="muted mt-5 max-w-lg text-lg">{tagline}</motion.p>
        <motion.div {...up(0.24)} className="mt-8 flex flex-wrap gap-3"><Link href="/courses" className="btn btn-gold" data-track="hero-browse">Browse courses</Link><Link href="/login?mode=register" className="btn btn-ghost">Create student account</Link></motion.div></div>
      <motion.div {...up(0.3)} className="card shadow-lift" aria-label="Student portal preview">
        <div className="mb-4 flex items-center justify-between"><p className="font-display text-lg font-semibold">My learning</p><span className="chip !py-1 text-xs">Portal preview</span></div>
        {ROWS.map(([t, p], i) => (<div key={t} className="mb-4"><div className="mb-1.5 flex justify-between text-sm"><span>{t}</span><span className="muted">{p}%</span></div>
          <div className="h-2 overflow-hidden rounded-full" style={{ background: "var(--line)" }}><motion.div className="h-full rounded-full" style={{ background: i === 1 ? "var(--gold)" : "#0F8B8D" }} initial={{ width: rm ? p + "%" : 0 }} animate={{ width: p + "%" }} transition={{ duration: 1, delay: 0.6 + i * 0.15, ease: "easeOut" }} /></div></div>))}
        <div className="flex items-center gap-2 rounded-xl p-3 text-sm" style={{ background: "var(--bg)" }}><CheckCircle2 className="text-teal" size={18} /><span>Application approved · fee receipt ready</span></div></motion.div></div></section>);
}
