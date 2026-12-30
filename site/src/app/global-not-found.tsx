import type { Metadata } from "next";
import Link from "next/link";
import { textos } from "@/content/textos";
import { fuentes } from "@/lib/fuentes";
import "./globals.css";

export const metadata: Metadata = { title: "404 · 180° Med Spa", robots: { index: false } };

export default function NoEncontrada() {
  return (
    <html lang="es" className={fuentes}>
      <body>
        <main className="oscuro grid min-h-svh content-center gap-14 bg-negro px-6 py-16 text-hueso sm:px-[10vw]">
          <div><h1 className="max-w-[14ch] text-champagne">{textos.es.error.h}</h1><Link href="/" className="boton oro mt-8">{textos.es.error.volver}</Link></div>
          <div lang="en"><h2 className="!text-2xl">{textos.en.error.h}</h2><Link href="/en" className="enlace mt-2 text-champagne">{textos.en.error.volver}</Link></div>
        </main>
      </body>
    </html>
  );
}
