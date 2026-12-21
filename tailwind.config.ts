import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { brand: { 50:"#effcf4",100:"#d8f8e3",500:"#20a45b",600:"#168447",700:"#116b3a",900:"#103b27" } }, boxShadow: { soft:"0 12px 40px rgba(16,59,39,.08)" } } },
  plugins: []
};
export default config;