# Advanced Education Website (starter)
Next.js 14 (App Router) + TypeScript + Tailwind + MongoDB (Mongoose) + Recharts + Razorpay + Cloudinary.

## Local setup
1. `npm install`
2. `cp .env.example .env.local` and fill values (MongoDB Atlas URI, JWT_SECRET, ADMIN_EMAIL/PASSWORD, Razorpay keys)
3. `cp .env.local .env` (the seed script reads .env), then `npm run seed`
4. `npm run dev` -> http://localhost:3000 ; admin login at /login
Demo students: demo1@example.com ... demo10@example.com / Demo@12345 (all DEMO-flagged, delete by re-running seed).

## Razorpay
Dashboard -> Settings -> API Keys. Put Key ID/Secret in env. Payments are verified server-side (HMAC) in /api/payments/verify; amount always comes from DB.

## Cloudinary
Create account, copy cloud name/key/secret into env. Use `authenticated` delivery type + signed URLs for paid lessons (not yet wired – see TODO).

## Vercel
Push to GitHub -> Import in Vercel -> add all env vars -> Deploy. In Atlas allow 0.0.0.0/0 (or Vercel IPs).

## What is included
Public: home, courses (search/filter) + course detail with syllabus & free-preview lessons, faculty, events/announcements, study resources (login to download), about, contact (form, WhatsApp, map, FAQ), dark mode.
Student (/student): register/login, profile, private document upload, enrolled courses, lesson player (video/PDF/text) with progress, certificates (auto at 100%), assignments with file submission, payments + printable receipts, announcements/events.
Admin (/admin): generic CRUD for all content (courses, categories, chapters, lessons, teachers, assignments, materials, events, announcements, testimonials, certificates, fee records, website settings), review of admissions (status + notes), payments (status/refunds, receipts), submissions (marks + feedback), students (activate/deactivate), messages, documents; CSV export everywhere; reports page; analytics (16 charts, all presets + custom range, DEMO/Real switch); Meta Pixel page; storage dashboard (live Cloudinary + Atlas data).

## Notes
- Private files: lessons/materials/documents are uploaded with Cloudinary `authenticated` type and only served via /api/secure-file after an access check, which redirects to a signed URL. Cloudinary signed URLs are not time-limited unless you enable token-based auth in your Cloudinary plan.
- Uploads go browser -> Cloudinary directly (Vercel 4.5 MB body limit). In Cloudinary set upload size limits for your plan.
- Rate limiting is in-memory (per serverless instance); use Upstash Redis for strict limits.
- Relations (course, chapter, student...) are searchable dropdowns; tables show names instead of IDs.
- Meta Pixel loads only after visitor consent; no personal data is sent.
- Demo data is flagged isDemo and the analytics screen separates DEMO from Real. Re-running the seed deletes only DEMO rows.
- Staff accounts: Admin -> Staff (admin role only). Staff can manage content, admissions, students, payments status and reports, but cannot manage staff, Meta Pixel or storage.
