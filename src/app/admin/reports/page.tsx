const R = [["Student registrations", "students"], ["Course enrollments", "enrollments"], ["Admissions", "admissions"], ["Fee collection / payments", "payments"], ["Course performance (views, fees)", "courses"], ["Assignments", "assignments"], ["Assignment submissions", "submissions"]];
export default function Reports() {
  return (<main className="max-w-2xl space-y-3 p-6"><h1 className="text-2xl font-bold">Reports (CSV)</h1><form className="card flex flex-wrap items-end gap-3 text-sm" action="#"><p className="w-full">Optional date range is applied by adding ?from=YYYY-MM-DD&amp;to=YYYY-MM-DD to the download link.</p></form>
    {R.map(([l, k]) => <div key={k} className="card flex justify-between"><span>{l}</span><a className="btn" href={`/api/export/${k}`}>Download CSV</a></div>)}</main>);
}
