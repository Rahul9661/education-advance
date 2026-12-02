import { NextResponse } from "next/server"; import { connect } from "@/lib/db"; import { superAdmin as admin } from "@/lib/guard"; import { PixelSettings } from "@/lib/models";
export async function GET() { if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 }); await connect(); return NextResponse.json((await PixelSettings.findOne().lean()) || { pixelId: "", enabled: false }); }
export async function POST(req: Request) {
  if (!(await admin())) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const { pixelId, enabled } = await req.json(); if (pixelId && !/^\d{6,20}$/.test(String(pixelId))) return NextResponse.json({ error: "Pixel ID must be 6-20 digits" }, { status: 400 });
  await connect(); const cur: any = await PixelSettings.findOne();
  return NextResponse.json(cur ? await PixelSettings.findByIdAndUpdate(cur._id, { pixelId, enabled: !!enabled }, { new: true }) : await PixelSettings.create({ pixelId, enabled: !!enabled }));
}
