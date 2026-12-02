import Link from "next/link"; import { Search } from "lucide-react";
import { connect } from "@/lib/db"; import { Course } from "@/lib/models"; import { getSession } from "@/lib/auth"; import Enroll from "./Enroll"; import CourseCard from "@/components/CourseCard";
export const dynamic = "force-dynamic";
export default async function Courses({ searchParams }: { searchParams: { q?: string; cat?: string } }) {
  await connect(); const s = await getSession(); const f: any = { published: true };
  if (searchParams.q) f.$text = { $search: searchParams.q }; if (searchParams.cat) f.category = searchParams.cat;
  const [courses, cats]: any[] = await Promise.all([Course.find(f).limit(48).lean(), Course.distinct("category", { published: true })]);
  return (<main><section className="relative overflow-hidden"><div className="paper absolute inset-0" aria-hidden /><div className="wrap relative py-12"><h1 className="text-4xl font-semibold md:text-5xl">Courses & programs</h1><p className="muted mt-2">Find a course by subject, then apply or enroll online.</p>
    <form data-search className="mt-6 flex max-w-xl gap-2"><div className="relative flex-1"><Search size={16} className="muted absolute left-3.5 top-3.5" /><input name="q" defaultValue={searchParams.q} placeholder="Search courses" className="input !pl-10" /></div>{searchParams.cat && <input type="hidden" name="cat" value={searchParams.cat} />}<button className="btn">Search</button></form></div></section>
    <div className="wrap pb-6"><div className="mb-8 flex flex-wrap gap-2"><Link href="/courses" className="chip" data-on={!searchParams.cat ? "1" : "0"}>All</Link>{cats.map((c: string) => <Link key={c} href={`/courses?cat=${encodeURIComponent(c)}`} className="chip" data-on={searchParams.cat === c ? "1" : "0"}>{c}</Link>)}</div>
      {courses.length === 0 && <p className="muted">No courses match your search. Try a different word or category.</p>}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{courses.map((c: any) => <CourseCard key={String(c._id)} c={c}><Enroll courseId={String(c._id)} title={c.title} loggedIn={!!s} /></CourseCard>)}</div></div></main>);
}
