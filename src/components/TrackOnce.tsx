"use client";
import { useEffect } from "react"; import { trackEvent } from "@/lib/track";
export default function TrackOnce({ type, label, pixel }: { type: string; label?: string; pixel?: string }) { useEffect(() => { trackEvent(type, { label, pixel, once: true }); }, [type, label, pixel]); return null; }
