import type { Config } from "tailwindcss";
export default { content: ["./src/**/*.{ts,tsx}"], theme: { extend: {
  colors: { ink: "#080d1a", panel: "#101830", line: "#233056", mute: "#9aa8c7", accent: "#6ee7f5", violet: "#8b7cf6" },
  fontFamily: { display: ["'Sora Variable'", "system-ui", "sans-serif"] } } } } satisfies Config;
