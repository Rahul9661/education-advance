import { getSettings } from "@/lib/settings";
export default async function About() {
  const s = await getSettings(); const B = ([["About the institute", s.about], ["Mission", s.mission], ["Vision", s.vision], ["Director's message", s.directorMessage], ["Principal's message", s.principalMessage], ["Infrastructure & facilities", s.facilities]] as [string, string][]).filter((x) => x[1]);
  return (<main className="wrap max-w-3xl space-y-8 py-12 leading-relaxed"><h1 className="text-4xl font-semibold">About {s.name || "us"}</h1>{B.length === 0 && <p>Add content in Admin → Website settings.</p>}
    {B.map(([h, t]) => <section key={h}><h2 className="font-semibold">{h}</h2><p className="whitespace-pre-wrap">{t}</p></section>)}{s.address && <p className="text-sm">Campus: {s.address}</p>}</main>);
}
