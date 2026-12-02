import Link from "next/link"; import { Clock, User, Atom, Calculator, Code2, Languages, Trophy, BookOpen } from "lucide-react";
const ART: Record<string, [string, string, any]> = { Science: ["#0F8B8D", "#0F1E3A", Atom], Commerce: ["#E39A10", "#7A3E00", Calculator], Computer: ["#4F46E5", "#0F1E3A", Code2], Languages: ["#C2410C", "#4A1D0A", Languages], "Competitive Exams": ["#0E7490", "#082F49", Trophy] };
export default function CourseCard({ c, children }: { c: any; children?: React.ReactNode }) {
  const [a, b, Icon] = ART[c.category] || ["#475569", "#0F1E3A", BookOpen];
  return (<article className="group card flex flex-col overflow-hidden !p-0 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
    <Link href={`/courses/${c.slug}`} className="relative block h-40 overflow-hidden" aria-label={c.title}>
      {c.image ? <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> :
        <div className="flex h-full items-center justify-center" style={{ background: `linear-gradient(135deg,${a},${b})` }}>
          <svg className="absolute inset-0 h-full w-full opacity-20" aria-hidden><defs><pattern id={"p" + String(c._id)} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" /></pattern></defs><rect width="100%" height="100%" fill={`url(#p${String(c._id)})`} /></svg>
          <Icon size={54} strokeWidth={1.2} className="relative text-white/90 transition duration-500 group-hover:scale-110" /></div>}
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink">{c.category}</span></Link>
    <div className="flex flex-1 flex-col p-5">
      <Link href={`/courses/${c.slug}`} className="font-display text-lg font-semibold leading-snug hover:underline">{c.title}</Link>
      <p className="muted mt-1.5 line-clamp-2 flex-1 text-sm">{c.description}</p>
      <div className="muted mt-3 flex items-center gap-4 text-xs"><span className="inline-flex items-center gap-1"><Clock size={14} />{c.duration}</span><span className="inline-flex items-center gap-1"><User size={14} />{c.instructor}</span></div>
      <div className="mt-4 flex items-center justify-between border-t pt-3" style={{ borderColor: "var(--line)" }}><span className="font-display text-xl font-semibold">{c.fee ? `₹${Number(c.fee).toLocaleString("en-IN")}` : "Free"}</span><Link href={`/courses/${c.slug}`} className="text-sm font-semibold underline-offset-4 hover:underline">View details</Link></div>
      {children}</div></article>);
}
