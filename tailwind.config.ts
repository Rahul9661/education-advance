import type { Config } from "tailwindcss";
export default { darkMode: "class", content: ["./src/**/*.{ts,tsx}"],
 theme: { extend: { colors: { ink: "#0F1E3A", teal: { DEFAULT: "#0F8B8D" }, amber: { DEFAULT: "#E39A10" }, mist: "#F3F5FA" }, fontFamily: { sans: ["var(--font-main)", "system-ui"], display: ["var(--font-display)", "Georgia", "serif"] },
   boxShadow: { lift: "0 10px 30px -12px rgba(15,30,58,.35)" } } }, plugins: [] } satisfies Config;
