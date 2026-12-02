import { connect } from "./db"; import { InstituteSettings } from "./models";
export async function getSettings(): Promise<any> {
  try { await connect(); return (await InstituteSettings.findOne().lean()) || {}; } catch { return {}; }
}
