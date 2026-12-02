import Link from "next/link"; import { CFG } from "@/lib/adminConfig"; import { getSession } from "@/lib/auth";
export default async function L({ children }: { children: React.ReactNode }) {
  const s = await getSession(); const su = s?.role === "admin";
  const links = [["Analytics", "/admin/analytics"], ...Object.entries(CFG).map(([k, v]) => [v.l, `/admin/manage/${k}`]), ...(su ? [["Staff", "/admin/staff"], ["Meta Pixel", "/admin/pixel"], ["Storage", "/admin/storage"]] : []), ["Reports", "/admin/reports"]];
  return (<div className="flex flex-col md:flex-row"><aside className="surface flex shrink-0 flex-wrap gap-x-4 gap-y-1 border-b p-4 text-sm md:min-h-screen md:w-52 md:flex-col md:border-b-0 md:border-r">{links.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</aside><div className="min-w-0 flex-1">{children}</div></div>);
}
