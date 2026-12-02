import "./globals.css";
import Link from "next/link"; import { Fraunces, Instrument_Sans } from "next/font/google";
import { getSession } from "@/lib/auth"; import { getSettings } from "@/lib/settings"; import { connect } from "@/lib/db"; import { PixelSettings } from "@/lib/models";
import Analytics from "@/components/Analytics"; import Nav from "@/components/Nav";
const display = Fraunces({ subsets: ["latin"], variable: "--font-display" }); const main = Instrument_Sans({ subsets: ["latin"], variable: "--font-main" });
export const dynamic = "force-dynamic";
export async function generateMetadata() { const s = await getSettings(); return { title: s.name || "Northfield Academy (DEMO)", description: s.tagline || "Courses, admissions and student portal" }; }
export default async function Root({ children }: { children: React.ReactNode }) {
  const [s, st] = await Promise.all([getSession(), getSettings()]);
  let pixel: any = null; try { await connect(); pixel = await PixelSettings.findOne({ enabled: true }).lean(); } catch {}
  const nav = [["Courses", "/courses"], ["Faculty", "/faculty"], ["Events", "/events"], ["Resources", "/resources"], ["About", "/about"], ["Contact", "/contact"]];
  const name = st.name || "Northfield Academy";
  return (<html lang="en" suppressHydrationWarning><body className={`${display.variable} ${main.variable} font-sans`}>
    <header className="surface sticky top-0 z-40 border-b backdrop-blur"><div className="wrap relative flex items-center justify-between py-3.5">
      <Link href="/" className="flex items-center gap-2.5">{st.logo ? <img src={st.logo} alt="" className="h-9" /> : <span className="font-display flex h-9 w-9 items-center justify-center rounded-xl text-lg font-semibold" style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>{name[0]}</span>}<span className="font-display text-lg font-semibold">{name}</span></Link>
      <Nav links={nav} user={s ? { role: s.role } : null} /></div></header>
    {children}
    <footer className="mt-20 border-t py-12 text-sm" style={{ borderColor: "var(--line)", background: "var(--surface)" }}><div className="wrap grid gap-8 md:grid-cols-4">
      <div className="md:col-span-2"><p className="font-display text-xl font-semibold">{name}</p><p className="muted mt-2 max-w-sm">{st.tagline || "Learning that fits your life."}</p></div>
      <div><p className="mb-2 font-semibold">Explore</p><ul className="muted space-y-1">{nav.map(([l, h]) => <li key={h}><Link href={h}>{l}</Link></li>)}</ul></div>
      <div><p className="mb-2 font-semibold">Contact</p><ul className="muted space-y-1"><li>{st.address}</li><li>{st.phone}</li><li>{st.email}</li>{st.facebook && <li><a href={st.facebook}>Facebook</a></li>}{st.instagram && <li><a href={st.instagram}>Instagram</a></li>}{st.youtube && <li><a href={st.youtube}>YouTube</a></li>}</ul></div></div></footer>
    <Analytics pixelId={pixel?.pixelId} /></body></html>);
}
