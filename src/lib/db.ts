import mongoose from "mongoose";
const g = globalThis as any;
g._m = g._m || { conn: null, p: null };
export async function connect() {
  if (g._m.conn) return g._m.conn;
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI missing");
  g._m.p = g._m.p || mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  g._m.conn = await g._m.p;
  return g._m.conn;
}
