"use client";
import Link from "next/link"; import { usePathname } from "next/navigation"; import { useState } from "react"; import { Menu, X } from "lucide-react"; import ThemeToggle from "./ThemeToggle";
export default function Nav({ links, user }: { links: string[][]; user: { role: string } | null }) {
  const [open, setOpen] = useState(false); const path = usePathname();
  const items = links.map(([l, h]) => <Link key={h} href={h} onClick={() => setOpen(false)} className={"transition hover:opacity-100 " + (path.startsWith(h) ? "font-semibold" : "opacity-75")}>{l}</Link>);
  return (<>
    <nav className="hidden items-center gap-6 text-sm md:flex">{items}</nav>
    <div className="hidden items-center gap-3 md:flex"><ThemeToggle />
      {user ? <><Link className="btn btn-ghost" href={user.role === "student" ? "/student" : "/admin"}>Dashboard</Link><form action="/api/auth/logout" method="post"><button className="btn">Log out</button></form></> : <><Link className="btn btn-ghost" href="/login">Log in</Link><Link className="btn" href="/login?mode=register">Apply now</Link></>}</div>
    <button aria-label="Menu" className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    {open && <div className="surface absolute inset-x-0 top-full z-40 flex flex-col gap-4 border-b p-6 text-base md:hidden">{items}<div className="flex items-center gap-3"><ThemeToggle />
      {user ? <Link className="btn" href={user.role === "student" ? "/student" : "/admin"} onClick={() => setOpen(false)}>Dashboard</Link> : <Link className="btn" href="/login" onClick={() => setOpen(false)}>Log in</Link>}</div></div>}</>);
}
