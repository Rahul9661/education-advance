import { notFound } from "next/navigation"; import { CFG } from "@/lib/adminConfig"; import Manager from "./Manager";
export default function P({ params }: { params: { model: string } }) {
  const c = CFG[params.model]; if (!c) notFound();
  return <main className="p-6"><h1 className="mb-4 text-2xl font-bold">{c.l}</h1><Manager model={params.model} fields={c.f} cols={c.cols} canCreate={c.create !== false} links={c.links || []} /></main>;
}
