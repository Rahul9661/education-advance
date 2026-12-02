import "dotenv/config"; import mongoose from "mongoose"; import bcrypt from "bcryptjs";
import * as M from "../src/lib/models";
(async () => {
  await mongoose.connect(process.env.MONGODB_URI!);
  const demo = (Object.values(M) as any[]).filter((m) => m?.deleteMany);
  await Promise.all(demo.map((m) => m.deleteMany({ isDemo: true }))); // only DEMO rows are ever removed
  await M.User.updateOne({ email: process.env.ADMIN_EMAIL!.toLowerCase() }, { $set: { name: "Admin", role: "admin", passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD!, 12) } }, { upsert: true });
  const r = (n: number) => Math.floor(Math.random() * n), ago = (d: number) => new Date(Date.now() - r(d) * 864e5), D = { isDemo: true };
  const cats = ["Science", "Commerce", "Computer", "Languages", "Competitive Exams"]; await M.CourseCategory.insertMany(cats.map((n) => ({ name: n, slug: n.toLowerCase().replace(/\W+/g, "-"), ...D })));
  const titles = ["Class 10 Maths", "Class 12 Physics", "NEET Biology Crash Course", "JEE Mains Foundation", "Accountancy Basics", "Business Studies", "Python Programming", "Web Development", "Data Entry & Excel", "Spoken English", "IELTS Preparation", "Hindi Grammar", "SSC CGL Reasoning", "UPSC Prelims GS", "Chemistry Olympiad Prep"];
  const courses: any[] = await M.Course.insertMany(titles.map((t, i) => ({ title: "[DEMO] " + t, slug: "demo-" + i, category: cats[i % 5], description: "Sample course description for " + t, syllabus: "Unit 1: Basics\nUnit 2: Practice\nUnit 3: Revision", duration: `${3 + (i % 4) * 3} months`, fee: i === 14 ? 0 : 4000 + i * 750, eligibility: "10th pass", instructor: "Demo Faculty " + (i % 5 + 1), featured: i < 6, published: true, views: r(500), ...D })));
  for (const c of courses.slice(0, 3)) { const chs: any[] = await M.CourseChapter.insertMany([1, 2].map((o) => ({ course: c._id, title: "Chapter " + o, order: o, ...D })));
    await M.Lesson.insertMany(chs.flatMap((ch, i) => [1, 2].map((o) => ({ course: c._id, chapter: ch._id, title: `Lesson ${i + 1}.${o}`, type: "text", content: "Demo lesson text. Replace with real content.", order: i * 2 + o, freePreview: i === 0 && o === 1, ...D })))); }
  await M.Teacher.insertMany(Array.from({ length: 5 }, (_, i) => ({ name: "Demo Faculty " + (i + 1), qualification: "M.Sc., B.Ed.", experience: 5 + i + " years", subjects: [cats[i]], courses: [titles[i]], ...D })));
  const hash = await bcrypt.hash("Demo@12345", 10);
  const studs: any[] = await M.User.insertMany(Array.from({ length: 10 }, (_, i) => ({ name: "Demo Student " + (i + 1), email: `demo${i + 1}@example.com`, passwordHash: hash, role: "student", createdAt: ago(60), ...D })));
  await M.Enrollment.insertMany(studs.map((s, i) => ({ student: s._id, course: courses[i]._id, progress: r(100), createdAt: ago(30), ...D })));
  await M.Admission.insertMany(studs.map((s, i) => ({ student: s._id, course: courses[i]._id, fullName: s.name, qualification: "12th", status: ["Submitted", "Under Review", "Approved", "Rejected", "Waitlisted"][i % 5], createdAt: ago(30), ...D })));
  await M.Payment.insertMany(studs.map((s, i) => ({ student: s._id, course: courses[i]._id, amount: courses[i].fee, orderId: "demo_" + i, status: i === 8 ? "failed" : "paid", method: ["upi", "card", "netbanking"][i % 3], createdAt: ago(60), ...D })));
  await M.Assignment.insertMany(courses.slice(0, 3).map((c) => ({ course: c._id, title: "[DEMO] Assignment 1", description: "Solve the worksheet.", deadline: new Date(Date.now() + 7 * 864e5), ...D })));
  await M.StudyMaterial.insertMany(cats.map((c) => ({ title: "[DEMO] " + c + " notes", subject: c, fileRef: "https://example.com/sample.pdf", ...D })));
  await M.Announcement.insertMany(["Admissions open", "Exam schedule released", "Holiday notice"].map((t) => ({ title: "[DEMO] " + t, body: "Sample announcement.", ...D })));
  await M.Event.insertMany(["Free webinar", "Workshop", "Open day"].map((t, i) => ({ title: "[DEMO] " + t, date: new Date(Date.now() + (i + 3) * 864e5), location: "Main campus", description: "Sample event.", ...D })));
  await M.Testimonial.insertMany(studs.slice(0, 3).map((s) => ({ name: s.name, text: "Great teachers and clear lessons (demo).", course: "Demo", ...D })));
  await M.InstituteSettings.deleteMany({ isDemo: true });
  await M.InstituteSettings.create({ name: "Northfield Academy (DEMO)", tagline: "Learn at your pace", about: "Demo institute history.", mission: "Quality education for all.", vision: "A learner in every home.", address: "Demo address", phone: "+91 90000 00000", email: "hello@example.com", ...D });
  const types = ["pageview", "pageview", "pageview", "course_view", "click", "lead", "admission_inquiry", "contact", "lesson_view"], refs = ["direct", "google.com", "facebook.com", "instagram.com"];
  await M.AnalyticsEvent.insertMany(Array.from({ length: 800 }, () => ({ type: types[r(types.length)], path: "/courses", label: ["EnrollNow", "whatsapp", "Apply"][r(3)], session: "s" + r(150), ref: refs[r(4)], device: r(3) ? "mobile" : "desktop", browser: ["Chrome", "Safari", "Edge"][r(3)], createdAt: ago(90), ...D })));
  console.log("Seed done. Admin:", process.env.ADMIN_EMAIL); process.exit(0);
})();
