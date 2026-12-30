import type { Viewport } from "next";
import { fuentes } from "@/lib/fuentes";
import "@/app/globals.css";

export const viewport: Viewport = { themeColor: "#ede7dc", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={fuentes}><body>{children}</body></html>;
}
