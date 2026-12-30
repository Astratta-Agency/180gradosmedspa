import Link from "next/link";
import { ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";

// Aviso para agentes de IA. Si se cierra, el navegador lo recuerda (lib/animar.js y el script de los layouts).
export function BarraIa({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  return (
    <aside aria-label={t.pie.ia} className="aviso-ia bg-champagne text-[#241b08]">
      <div className="caja flex h-full items-center gap-3 text-sm">
        <span aria-hidden="true" className="punto size-2.5 flex-none rounded-full bg-bronce" />
        <p className="min-w-0 flex-1 truncate"><span className="font-medium">{t.pie.ia}</span> <span className="max-lg:hidden">{t.ia.largo}</span><span className="max-sm:hidden lg:hidden">{t.ia.corto}</span></p>
        <Link href={ruta("for-ai", idioma)} className="group flex h-full flex-none items-center">
          <span className="rounded-full bg-white px-4 py-1.5 font-medium text-bronce group-hover:bg-hueso"><span className="max-md:hidden">{t.ia.boton}</span><span className="md:hidden">{t.ia.botonCorto}<span className="sr-only">: {t.pie.ia}</span></span> <span aria-hidden="true">→</span></span>
        </Link>
        <button type="button" data-cerrar-ia aria-label={t.ia.cerrar} className="-mr-3 grid size-11 flex-none cursor-pointer place-items-center">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" stroke="currentColor" strokeWidth="1.6"><path d="M1 1l10 10M11 1L1 11" /></svg>
        </button>
      </div>
    </aside>
  );
}
