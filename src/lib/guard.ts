import { getSession } from "./auth";
export async function admin() { const s = await getSession(); return s && ["admin", "staff"].includes(s.role) ? s : null; }
export async function superAdmin() { const s = await getSession(); return s && s.role === "admin" ? s : null; }
