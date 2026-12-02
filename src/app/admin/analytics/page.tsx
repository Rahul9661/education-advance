import { connect } from "@/lib/db";
import { User, Course, Teacher, Admission, Payment, Enrollment, AnalyticsEvent, Lesson, Submission, ContactMessage } from "@/lib/models";
import ChartGrid, { Item } from "./ChartGrid";
export const dynamic = "force-dynamic";
const PRESETS = [["today", "Today"], ["yesterday", "Yesterday"], ["7", "Last 7 days"], ["30", "Last 30 days"], ["90", "Last 90 days"], ["180", "Last 6 months"], ["365", "Last 12 months"], ["custom", "Custom range"]];
function range(sp: Record<string, string>) {
  const now = new Date(), sod = new Date(now.getFullYear(), now.getMonth(), now.getDate()), r = sp.range || "30"; let from: Date, to = new Date(now.getTime() + 1);
  if (r === "today") from = sod; else if (r === "yesterday") { to = sod; from = new Date(sod.getTime() - 864e5); }
  else if (r === "custom" && sp.from && sp.to) { from = new Date(sp.from); to = new Date(new Date(sp.to).getTime() + 864e5); } else from = new Date(now.getTime() - (Number(r) || 30) * 864e5);
  return { from, to };
}
const D = { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, MO = { $dateToString: { format: "%Y-%m", date: "$createdAt" } };
export default async function A({ searchParams: sp }: { searchParams: Record<string, string> }) {
  await connect(); const { from, to } = range(sp); const dm = { isDemo: (sp.data || "demo") === "demo" }; const inR = { createdAt: { $gte: from, $lt: to } };
  const sod = new Date(new Date().setHours(0, 0, 0, 0)), som = new Date(sod.getFullYear(), sod.getMonth(), 1);
  const grp = (M: any, match: any, id: any, val: any = { $sum: 1 }) => M.aggregate([{ $match: { ...dm, ...inR, ...match } }, { $group: { _id: id, v: val } }, { $sort: { _id: 1 } }]).then((r: any[]) => r.map((x) => ({ name: String(x._id ?? "unknown"), value: x.v })));
  const sum = async (m: any) => (await Payment.aggregate([{ $match: { ...dm, ...m } }, { $group: { _id: null, t: { $sum: "$amount" } } }]))[0]?.t || 0;
  const ev = (type: string) => AnalyticsEvent.countDocuments({ ...dm, ...inR, type });
  const [views, sessions, clicks, contacts, inquiries, courseViews, lessonViews, students, newStu, courses, pubCourses, teachers, adm, pend, appr, enr, lessons, subs, collected, today, month, pending, okPay, failed, refunds] = await Promise.all([ev("pageview"),
    AnalyticsEvent.distinct("session", { ...dm, ...inR, type: "pageview" }), ev("click"), ContactMessage.countDocuments({ ...dm, ...inR }), AnalyticsEvent.countDocuments({ ...dm, ...inR, type: { $in: ["lead", "admission_inquiry"] } }), ev("course_view"), ev("lesson_view"),
    User.countDocuments({ ...dm, role: "student" }), User.countDocuments({ ...dm, role: "student", ...inR }), Course.countDocuments(dm), Course.countDocuments({ ...dm, published: true }), Teacher.countDocuments(dm), Admission.countDocuments({ ...dm, ...inR }),
    Admission.countDocuments({ ...dm, status: { $in: ["Submitted", "Under Review"] } }), Admission.countDocuments({ ...dm, status: "Approved" }), Enrollment.countDocuments({ ...dm, ...inR }), Lesson.countDocuments(dm), Submission.countDocuments({ ...dm, ...inR }),
    sum({ status: "paid", ...inR }), sum({ status: "paid", createdAt: { $gte: sod } }), sum({ status: "paid", createdAt: { $gte: som } }), Payment.countDocuments({ ...dm, status: "created", ...inR }), Payment.countDocuments({ ...dm, status: "paid", ...inR }), Payment.countDocuments({ ...dm, status: "failed", ...inR }), Payment.countDocuments({ ...dm, status: "refunded", ...inR })]);
  const [daily, monthly, adm_d, reg_d, enr_d, rev_d, fee_m, method, device, browser, source, clickLbl, leads, pays] = await Promise.all([grp(AnalyticsEvent, { type: "pageview" }, D), grp(AnalyticsEvent, { type: "pageview" }, MO), grp(AnalyticsEvent, { type: { $in: ["lead", "admission_inquiry"] } }, D),
    grp(User, { role: "student" }, D), grp(Enrollment, {}, D), grp(Payment, { status: "paid" }, D, { $sum: "$amount" }), grp(Payment, { status: "paid" }, MO, { $sum: "$amount" }), grp(Payment, { status: "paid" }, "$method"),
    grp(AnalyticsEvent, { type: "pageview" }, "$device"), grp(AnalyticsEvent, { type: "pageview" }, "$browser"), grp(AnalyticsEvent, { type: "pageview" }, "$ref"), grp(AnalyticsEvent, { type: "click" }, "$label"), grp(AnalyticsEvent, { type: { $in: ["lead", "admission_inquiry"] } }, D), grp(Payment, { status: "paid" }, D)]);
  const top: any[] = await Course.find(dm).sort({ views: -1 }).limit(8).select("title views").lean();
  const pop: any[] = await Enrollment.aggregate([{ $match: { ...dm, ...inR } }, { $group: { _id: "$course", v: { $sum: 1 } } }, { $sort: { v: -1 } }, { $limit: 8 }, { $lookup: { from: "courses", localField: "_id", foreignField: "_id", as: "c" } }]);
  const prog: any[] = await Enrollment.aggregate([{ $match: dm }, { $bucket: { groupBy: "$progress", boundaries: [0, 25, 50, 75, 101], default: "other", output: { v: { $sum: 1 } } } }]);
  const dates = Array.from(new Set([...leads.map((x: any) => x.name), ...pays.map((x: any) => x.name)])).sort();
  const items: Item[] = [{ title: "Daily visitors (page views)", kind: "line", data: daily }, { title: "Monthly visitors", kind: "bar", data: monthly }, { title: "Course views (all time)", kind: "bar", data: top.map((c) => ({ name: c.title.replace("[DEMO] ", ""), value: c.views })) },
    { title: "Admission inquiries", kind: "line", data: adm_d }, { title: "Student registrations", kind: "line", data: reg_d }, { title: "Course enrollments", kind: "line", data: enr_d }, { title: "Revenue (₹)", kind: "line", data: rev_d }, { title: "Fee collection by month (₹)", kind: "bar", data: fee_m },
    { title: "Payment methods", kind: "pie", data: method }, { title: "Course popularity (enrollments)", kind: "bar", data: pop.map((p) => ({ name: (p.c[0]?.title || "?").replace("[DEMO] ", ""), value: p.v })) }, { title: "Student progress (% buckets)", kind: "bar", data: prog.map((p) => ({ name: p._id === "other" ? "other" : `${p._id}-${Math.min(p._id + 24, 100)}%`, value: p.v })) },
    { title: "Device usage", kind: "pie", data: device }, { title: "Browsers", kind: "pie", data: browser }, { title: "Traffic sources", kind: "pie", data: source }, { title: "Button clicks", kind: "bar", data: clickLbl },
    { title: "Lead conversion (leads vs paid enrollments)", kind: "line", s1: "Leads", s2: "Paid", data: dates.map((d) => ({ name: d, value: leads.find((x: any) => x.name === d)?.value || 0, value2: pays.find((x: any) => x.name === d)?.value || 0 })) }];
  const S = ([["Page views", views], ["Unique visitors / sessions", sessions.length], ["Course views", courseViews], ["Button clicks", clicks], ["Admission inquiries", inquiries], ["Contact submissions", contacts], ["Total students", students], ["New registrations", newStu], ["Courses (published)", `${courses} (${pubCourses})`], ["Teachers", teachers], ["Admissions", adm], ["Pending / approved", `${pend} / ${appr}`], ["Enrollments", enr], ["Total lessons", lessons], ["Lesson views", lessonViews], ["Submissions", subs],
    ["Collected (range)", "₹" + collected], ["Today", "₹" + today], ["This month", "₹" + month], ["Pending payments", pending], ["Successful", okPay], ["Failed", failed], ["Refunds", refunds]] as [string, any][]);
  return (<main className="space-y-6 p-6"><h1 className="text-2xl font-bold">Analytics</h1>
    <form className="card flex flex-wrap items-end gap-3 text-sm"><select name="range" defaultValue={sp.range || "30"} className="input w-40">{PRESETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><input type="date" name="from" defaultValue={sp.from} className="input w-40" /><input type="date" name="to" defaultValue={sp.to} className="input w-40" />
      <select name="data" defaultValue={sp.data || "demo"} className="input w-40"><option value="demo">DEMO data</option><option value="real">Real data</option></select><button className="btn">Apply</button></form>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{S.map(([l, v]) => <div key={l} className="card"><p className="text-xs">{l}</p><p className="text-xl font-bold">{v}</p></div>)}</div><ChartGrid items={items} /></main>);
}
