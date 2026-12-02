import Link from "next/link";
export default function L({ children }: { children: React.ReactNode }) {
  return <><nav className="flex gap-5 border-b surface px-6 py-2 text-sm  ">{[["Dashboard", "/student"], ["Assignments", "/student/assignments"], ["Profile & documents", "/student/profile"], ["Support", "/contact"]].map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}</nav>{children}</>;
}
