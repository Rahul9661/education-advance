import * as M from "./models";
export type F = { k: string; l: string; t: "ref" | "text" | "textarea" | "number" | "boolean" | "select" | "date" | "image" | "file" | "list"; o?: string[]; r?: string; dep?: string };
export type Cfg = { m: any; l: string; f: F[]; s: string[]; cols: string[]; filter?: any; create?: boolean; links?: { l: string; href: string }[]; pre?: (d: any) => void; refs?: Record<string, string> };
const t = (k: string, l: string, ty: F["t"] = "text", o?: string[]): F => ({ k, l, t: ty, o });
const ref = (k: string, l: string, r: string, dep?: string): F => ({ k, l, t: "ref", r, dep });
const slug = (d: any, src: string) => { if (!d.slug) d.slug = String(d[src] || "item").toLowerCase().replace(/\W+/g, "-") + "-" + Math.random().toString(36).slice(2, 6); };
export const CFG: Record<string, Cfg> = {
  courses: { m: M.Course, l: "Courses", s: ["title", "category"], cols: ["title", "category", "fee", "published", "views"], pre: (d) => slug(d, "title"),
    f: [t("title", "Title"), t("category", "Category"), t("description", "Description", "textarea"), t("syllabus", "Syllabus", "textarea"), t("image", "Image", "image"), t("duration", "Duration"), t("fee", "Fee (INR)", "number"), t("eligibility", "Eligibility"), t("instructor", "Instructor"), t("enrollmentLimit", "Enrollment limit (0 = none)", "number"), t("published", "Published", "boolean"), t("featured", "Featured", "boolean")] },
  categories: { m: M.CourseCategory, l: "Categories", s: ["name"], cols: ["name", "slug"], pre: (d) => slug(d, "name"), f: [t("name", "Name")] },
  chapters: { m: M.CourseChapter, l: "Chapters", s: ["title"], cols: ["title", "course", "order"], refs: { course: "courses" }, f: [ref("course", "Course", "courses"), t("title", "Title"), t("order", "Order", "number")] },
  lessons: { m: M.Lesson, l: "Lessons", s: ["title"], cols: ["title", "course", "type", "order", "freePreview"], refs: { course: "courses", chapter: "chapters" }, links: [{ l: "File", href: "/api/secure-file?model=lessons&id={id}&field=mediaPublicId" }],
    f: [ref("course", "Course", "courses"), ref("chapter", "Chapter", "chapters", "course"), t("title", "Title"), t("type", "Type", "select", ["video", "text", "pdf"]), t("content", "Text content", "textarea"), t("mediaPublicId", "Video / PDF (private upload)", "file"), t("order", "Order", "number"), t("freePreview", "Free preview", "boolean")] },
  teachers: { m: M.Teacher, l: "Teachers", s: ["name"], cols: ["name", "qualification", "experience"],
    f: [t("name", "Name"), t("qualification", "Qualification"), t("experience", "Experience"), t("subjects", "Subjects (comma separated)", "list"), t("courses", "Courses taught (comma separated)", "list"), t("image", "Photo", "image")] },
  students: { m: M.User, l: "Students", s: ["name", "email"], filter: { role: "student" }, create: false, cols: ["name", "email", "phone", "active"], f: [t("name", "Name"), t("phone", "Phone"), t("active", "Account active", "boolean")] },
  enrollments: { m: M.Enrollment, l: "Enrollments", s: ["status"], create: false, cols: ["student", "course", "progress", "status"], refs: { student: "students", course: "courses" }, f: [t("progress", "Progress %", "number"), t("status", "Status", "select", ["active", "suspended", "completed"])] },
  admissions: { m: M.Admission, l: "Admissions", s: ["fullName", "qualification", "status"], create: false, cols: ["fullName", "course", "qualification", "status", "notes"], refs: { course: "courses" },
    f: [t("status", "Status", "select", ["Submitted", "Under Review", "Approved", "Rejected", "Waitlisted"]), t("notes", "Internal notes", "textarea")] },
  payments: { m: M.Payment, l: "Payments", s: ["orderId", "paymentId", "status"], create: false, cols: ["student", "course", "amount", "status", "method", "orderId"], refs: { student: "students", course: "courses" }, links: [{ l: "Receipt", href: "/receipt/{id}" }],
    f: [t("status", "Status", "select", ["created", "paid", "failed", "refunded"])] },
  fees: { m: M.FeeRecord, l: "Fee records", s: [], cols: ["student", "amount", "due", "paid"], refs: { student: "students" }, f: [ref("student", "Student", "students"), t("amount", "Amount", "number"), t("due", "Due date", "date"), t("paid", "Paid", "boolean")] },
  assignments: { m: M.Assignment, l: "Assignments", s: ["title"], cols: ["title", "course", "deadline"], refs: { course: "courses" }, links: [{ l: "Resource", href: "/api/secure-file?model=assignments&id={id}&field=resource" }],
    f: [ref("course", "Course", "courses"), t("title", "Title"), t("description", "Description", "textarea"), t("deadline", "Deadline", "date"), t("resource", "Resource file (private)", "file")] },
  submissions: { m: M.Submission, l: "Submissions", s: ["text"], create: false, cols: ["assignment", "student", "marks", "feedback"], refs: { assignment: "assignments", student: "students" }, links: [{ l: "File", href: "/api/secure-file?model=submissions&id={id}&field=fileRef" }], f: [t("marks", "Marks", "number"), t("feedback", "Feedback", "textarea")] },
  materials: { m: M.StudyMaterial, l: "Study materials", s: ["title", "subject"], cols: ["title", "subject"], links: [{ l: "File", href: "/api/secure-file?model=materials&id={id}&field=fileRef" }], f: [t("title", "Title"), t("subject", "Subject"), t("fileRef", "File (private upload)", "file")] },
  events: { m: M.Event, l: "Events", s: ["title"], cols: ["title", "date", "location"], f: [t("title", "Title"), t("date", "Date", "date"), t("location", "Location"), t("description", "Description", "textarea")] },
  announcements: { m: M.Announcement, l: "Announcements", s: ["title"], cols: ["title"], f: [t("title", "Title"), t("body", "Body", "textarea")] },
  testimonials: { m: M.Testimonial, l: "Testimonials", s: ["name"], cols: ["name", "course"], f: [t("name", "Name"), t("course", "Course"), t("text", "Text", "textarea")] },
  messages: { m: M.ContactMessage, l: "Messages", s: ["name", "email", "message"], create: false, cols: ["name", "email", "phone", "message", "resolved"], f: [t("resolved", "Resolved", "boolean")] },
  documents: { m: M.StudentDocument, l: "Student documents", s: ["type"], create: false, cols: ["student", "type"], refs: { student: "students" }, links: [{ l: "Open", href: "/api/secure-file?model=documents&id={id}&field=publicId" }], f: [] },
  certificates: { m: M.Certificate, l: "Certificates", s: ["code"], cols: ["student", "course", "code"], refs: { student: "students", course: "courses" }, f: [ref("student", "Student", "students"), ref("course", "Course", "courses"), t("code", "Code")] },
  settings: { m: M.InstituteSettings, l: "Website settings", s: ["name"], cols: ["name", "phone", "email"],
    f: [t("name", "Institute name"), t("tagline", "Tagline"), t("logo", "Logo", "image"), t("primaryColor", "Theme color (hex)"), t("about", "About / history", "textarea"), t("mission", "Mission", "textarea"), t("vision", "Vision", "textarea"), t("directorMessage", "Director's message", "textarea"), t("principalMessage", "Principal's message", "textarea"), t("facilities", "Infrastructure & facilities", "textarea"), t("address", "Address"), t("phone", "Phone"), t("email", "Email"), t("whatsapp", "WhatsApp number (digits)"), t("mapEmbed", "Google Maps embed URL"), t("facebook", "Facebook URL"), t("instagram", "Instagram URL"), t("youtube", "YouTube URL")] },
};
export function pick(cfg: Cfg, b: any) {
  const o: any = {};
  for (const f of cfg.f) {
    if (!(f.k in b)) continue; let v = b[f.k];
    if (f.t === "number") v = Number(v) || 0;
    else if (f.t === "boolean") v = v === true || v === "true";
    else if (f.t === "list") v = String(v || "").split(",").map((x) => x.trim()).filter(Boolean);
    else if (f.t === "date") v = v ? new Date(v) : undefined;
    else if (f.t === "ref") { if (!/^[a-f0-9]{24}$/i.test(String(v))) continue; v = String(v); }
    else if (f.t === "select") { if (!f.o!.includes(v)) continue; }
    else v = String(v ?? "").slice(0, 20000);
    o[f.k] = v;
  }
  return o;
}

// label fields used for dropdowns and for showing names instead of IDs in tables
export const LAB: Record<string, string[]> = { courses: ["title"], chapters: ["title"], students: ["name", "email"], assignments: ["title"], teachers: ["name"] };
export const label = (key: string, d: any) => (LAB[key] || []).map((k) => d[k]).filter(Boolean).join(" · ");
