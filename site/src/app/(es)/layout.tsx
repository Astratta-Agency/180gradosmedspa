import type { Viewport } from "next";
import { recordarAviso } from "@/lib/aviso";
import { fuentes } from "@/lib/fuentes";
import "@/app/globals.css";

export const viewport: Viewport = { themeColor: "#ede7dc", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="es" className={fuentes} suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: recordarAviso }} />{children}</body></html>;
}
