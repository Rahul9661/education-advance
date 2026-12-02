"use client";
export default function PrintBtn() { return <button className="btn print:hidden" onClick={() => window.print()}>Print / Save as PDF</button>; }
