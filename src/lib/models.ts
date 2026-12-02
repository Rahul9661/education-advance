import mongoose, { Schema, models, model } from "mongoose";
const opt = { timestamps: true };
const def = (name: string, fields: any, indexes: any[] = []) => {
  const s = new Schema({ ...fields, isDemo: { type: Boolean, default: false, index: true } }, opt);
  indexes.forEach((i) => s.index(i));
  return (models[name] as mongoose.Model<any>) || model(name, s);
};
// Auth users (admin + student share one collection with role; password hash never returned)
export const User = def("User", { name: { type: String, required: true }, email: { type: String, required: true, unique: true, lowercase: true }, passwordHash: { type: String, select: false }, role: { type: String, enum: ["admin", "staff", "student"], default: "student" }, phone: String, active: { type: Boolean, default: true } });
export const Course = def("Course", { title: { type: String, required: true }, slug: { type: String, unique: true }, category: String, description: String, syllabus: String, image: String, duration: String, fee: { type: Number, default: 0 }, eligibility: String, instructor: String, published: { type: Boolean, default: true }, featured: Boolean, enrollmentLimit: Number, views: { type: Number, default: 0 } }, [{ title: "text", description: "text" }, { category: 1, published: 1 }]);
export const Enrollment = def("Enrollment", { student: { type: Schema.Types.ObjectId, ref: "User", index: true }, course: { type: Schema.Types.ObjectId, ref: "Course", index: true }, progress: { type: Number, default: 0 }, completedLessons: [Schema.Types.ObjectId], status: { type: String, default: "active" } }, [{ student: 1, course: 1 }]);
export const Admission = def("Admission", { student: { type: Schema.Types.ObjectId, ref: "User", index: true }, course: { type: Schema.Types.ObjectId, ref: "Course" }, fullName: String, qualification: String, status: { type: String, enum: ["Submitted", "Under Review", "Approved", "Rejected", "Waitlisted"], default: "Submitted", index: true }, notes: String });
export const Payment = def("Payment", { student: { type: Schema.Types.ObjectId, ref: "User", index: true }, course: { type: Schema.Types.ObjectId, ref: "Course" }, amount: Number, currency: { type: String, default: "INR" }, orderId: { type: String, index: true }, paymentId: String, status: { type: String, enum: ["created", "paid", "failed", "refunded"], default: "created", index: true }, method: String });
export const AnalyticsEvent = def("AnalyticsEvent", { type: { type: String, index: true }, path: String, ref: String, device: String, browser: String, session: String, label: String }, [{ createdAt: -1 }]);
// Remaining collections from the spec (schemas are minimal – extend per module)
export const Teacher = def("Teacher", { name: String, qualification: String, experience: String, subjects: [String], courses: [String], image: String });
export const CourseCategory = def("CourseCategory", { name: String, slug: String });
export const CourseChapter = def("CourseChapter", { course: Schema.Types.ObjectId, title: String, order: Number });
export const Lesson = def("Lesson", { course: Schema.Types.ObjectId, chapter: Schema.Types.ObjectId, title: String, type: { type: String, enum: ["video", "text", "pdf"] }, content: String, mediaPublicId: String, order: Number, freePreview: Boolean });
export const Assignment = def("Assignment", { course: Schema.Types.ObjectId, title: String, description: String, deadline: Date, resource: String });
export const Submission = def("Submission", { assignment: Schema.Types.ObjectId, student: Schema.Types.ObjectId, text: String, fileRef: String, marks: Number, feedback: String });
export const StudyMaterial = def("StudyMaterial", { title: String, subject: String, fileRef: String });
export const Certificate = def("Certificate", { student: Schema.Types.ObjectId, course: Schema.Types.ObjectId, code: String });
export const Event = def("Event", { title: String, date: Date, location: String, description: String });
export const Announcement = def("Announcement", { title: String, body: String });
export const ContactMessage = def("ContactMessage", { name: String, email: String, phone: String, message: String, resolved: Boolean });
export const Testimonial = def("Testimonial", { name: String, text: String, course: String });
export const InstituteSettings = def("InstituteSettings", { name: String, tagline: String, logo: String, about: String, mission: String, vision: String, directorMessage: String, principalMessage: String, facilities: String, address: String, phone: String, email: String, whatsapp: String, mapEmbed: String, facebook: String, instagram: String, youtube: String, primaryColor: String });
export const PixelSettings = def("PixelSettings", { pixelId: String, enabled: Boolean });
export const StudentDocument = def("StudentDocument", { student: Schema.Types.ObjectId, publicId: String, type: String });
export const Notification = def("Notification", { user: Schema.Types.ObjectId, message: String, read: Boolean });
export const MediaLibrary = def("MediaLibrary", { publicId: String, type: String, bytes: Number });
export const VisitorSession = def("VisitorSession", { session: String, device: String, browser: String });
export const FeeRecord = def("FeeRecord", { student: Schema.Types.ObjectId, amount: Number, due: Date, paid: Boolean });
export const Role = def("Role", { name: String, permissions: [String] });
