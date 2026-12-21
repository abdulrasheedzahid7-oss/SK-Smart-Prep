import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "SK Smart Prep | Free Board Preparation",
  description: "100% Syllabus Coverage + Board Pattern Tayari. Free Hai, Upload Ki Zaroorat Nahi."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}