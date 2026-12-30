import type { Viewport } from "next";
import { fuentes } from "@/lib/fuentes";
import "@/app/globals.css";

export const viewport: Viewport = { themeColor: "#0d0d0d", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es" className={fuentes}><body>{children}</body></html>;
}
