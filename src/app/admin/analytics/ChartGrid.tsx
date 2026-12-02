"use client";
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from "recharts";
const C = ["#0E9F8E", "#0F2A4A", "#F5A524", "#6366F1", "#EF4444", "#14B8A6", "#8B5CF6", "#64748B"];
export type Item = { title: string; kind: "line" | "bar" | "pie"; data: { name: string; value: number; value2?: number }[]; s1?: string; s2?: string };
export default function Grid({ items }: { items: Item[] }) {
  return (<div className="grid gap-4 lg:grid-cols-2">{items.map((it) => (<div key={it.title} className="card"><h3 className="mb-2 font-semibold">{it.title}</h3><div className="h-60">{it.data.length === 0 ? <p className="text-sm">No data in this range.</p> : <ResponsiveContainer>
    {it.kind === "line" ? <LineChart data={it.data}><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Legend /><Line name={it.s1 || "Total"} dataKey="value" stroke={C[0]} strokeWidth={2} />{it.s2 && <Line name={it.s2} dataKey="value2" stroke={C[2]} strokeWidth={2} />}</LineChart>
      : it.kind === "bar" ? <BarChart data={it.data}><XAxis dataKey="name" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="value" fill={C[1]} /></BarChart>
      : <PieChart><Pie data={it.data} dataKey="value" nameKey="name" outerRadius={80} label>{it.data.map((_, i) => <Cell key={i} fill={C[i % C.length]} />)}</Pie><Tooltip /><Legend /></PieChart>}</ResponsiveContainer>}</div></div>))}</div>);
}
