import { redirect } from "next/navigation"; import { getSession } from "@/lib/auth"; import StaffManager from "./StaffManager";
export default async function Staff() { const s = await getSession(); if (s?.role !== "admin") redirect("/admin/analytics"); return <StaffManager meId={s.id} />; }
