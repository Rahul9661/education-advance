"use client";
import { useEffect, useState } from "react"; import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  const [d, setD] = useState(false);
  useEffect(() => { const v = localStorage.getItem("theme") === "dark"; setD(v); document.documentElement.classList.toggle("dark", v); }, []);
  return <button aria-label="Toggle dark mode" onClick={() => { const v = !d; setD(v); localStorage.setItem("theme", v ? "dark" : "light"); document.documentElement.classList.toggle("dark", v); }}>{d ? <Sun size={18} /> : <Moon size={18} />}</button>;
}
