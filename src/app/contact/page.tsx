import { getSettings } from "@/lib/settings"; import ContactForm from "./ContactForm";
const FAQ = [["How do I apply?", "Open a course, press Apply now and fill the form. Track the status in your student portal."], ["How do I pay fees?", "Press Enroll now on the course page and pay securely through Razorpay."], ["Where do I find my lessons?", "Student dashboard → My courses after enrollment."], ["Need help?", "Use this form, WhatsApp or call us."]];
export default async function Contact() {
  const s = await getSettings(); const map = s.mapEmbed?.startsWith("https://www.google.com/maps/embed") ? s.mapEmbed : null;
  return (<main className="wrap grid gap-10 py-12 md:grid-cols-2"><section className="space-y-4"><h1 className="text-4xl font-semibold">Contact & support</h1><ContactForm />
    <div className="text-sm">{s.phone && <p>Phone: <a href={`tel:${s.phone}`}>{s.phone}</a></p>}{s.email && <p>Email: <a href={`mailto:${s.email}`}>{s.email}</a></p>}{s.whatsapp && <p><a data-track="whatsapp" href={`https://wa.me/${String(s.whatsapp).replace(/\D/g, "")}`}>Chat on WhatsApp</a></p>}</div></section>
    <section className="space-y-4">{map && <iframe src={map} className="h-64 w-full rounded-xl border" loading="lazy" title="Map" />}<h2 className="font-semibold">FAQs</h2>{FAQ.map(([q, a]) => <details key={q} className="card"><summary className="font-medium">{q}</summary><p className="mt-2 text-sm">{a}</p></details>)}</section></main>);
}
