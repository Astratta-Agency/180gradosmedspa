import Link from "next/link";
import type { ReactNode } from "react";
import { negocio } from "@/content/negocio";
import { paginas, publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { aJson, datosNegocio } from "@/lib/datos-google";
import { llamar, mapa, reservar, whatsapp } from "@/lib/enlaces";
import { Animaciones } from "./animaciones";
import { Encabezado } from "./encabezado";
import { Foto } from "./foto";

const redes = ["Instagram", "TikTok", "Facebook"];

export function Redes({ className }: { className?: string }) {
  return <>{negocio.redes.map((r, i) => <a key={r} href={r} className={className}>{redes[i]}</a>)}</>;
}

// Menú, pie, barra de celular y datos para Google. Lo comparten todas las páginas.
export function Marco({ id, idioma, datos = [], children }: { id: string; idioma: Idioma; datos?: unknown[]; children: ReactNode }) {
  const t = textos[idioma];
  const otro: Idioma = idioma === "es" ? "en" : "es";
  const pagina = paginas.find((p) => p.id === id)!;
  const inicio = ruta("inicio", idioma);
  const tratamiento = publicados.find((x) => x.id === id);
  const servicios = publicados.map((x) => ({ texto: x[idioma].nombre, href: x.ruta[idioma] }));
  const enlaces = [
    { texto: t.nav.nosotros, href: ruta("nosotros", idioma) },
    { texto: t.nav.preguntas, href: `${inicio}#preguntas` },
    { texto: t.nav.contacto, href: ruta("contacto", idioma) },
  ];
  const linkPie = "flex min-h-11 items-center hover:text-bronce";

  return (
    <>
      <a href="#contenido" className="boton oro absolute left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">{t.nav.saltar}</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: aJson([datosNegocio, ...datos]) }} />
      <Encabezado inicio={inicio} reservar={{ texto: t.reservar, href: reservar(id) }} otro={{ texto: t.nav.otroIdioma, href: pagina.ruta[otro], lang: otro }} servicios={[...servicios, { texto: t.nav.todos, href: ruta("servicios", idioma) }]} enlaces={enlaces} t={t.nav} />
      <Animaciones key={`${idioma}-${id}`} />
      <main id="contenido" tabIndex={-1} className="overflow-x-clip outline-none">{children}</main>

      <footer className="bg-arena pb-28 lg:pb-0">
        {id !== "for-ai" && id !== "privacidad" && (
          <div className="px-2 pt-2 sm:px-4 sm:pt-4"><div className="relative mx-auto flex min-h-[560px] max-w-[1560px] items-end overflow-hidden rounded-[32px] p-3 sm:p-6 lg:min-h-[600px] lg:items-center lg:rounded-[56px] lg:p-16">
            <Foto id="cuidado-facial" idioma={idioma} sizes="96vw" className="!object-[50%_38%]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(237_231_220/.75),transparent_60%)] lg:bg-[linear-gradient(to_right,rgb(237_231_220/.85),transparent_65%)]" />
            <div data-a="sube" className="vidrio relative w-full rounded-[28px] p-6 sm:p-10 lg:w-auto">
              <h2 className="max-w-[14ch] !text-[clamp(2.1rem,4.4vw,3.6rem)]">{t.inicio.cierre[0]}</h2>
              <p className="mt-4">{t.inicio.cierre[1]}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={reservar(id)} className="boton oro">{t.reservarCita}</a>
              <a href={whatsapp(idioma, tratamiento?.[idioma].nombre)} className="boton linea">{t.whatsapp}</a>
            </div>
            </div>
          </div></div>
        )}
        <div className="caja grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-xl text-bronce">{t.pie.visitanos}</p>
            <address className="mt-3 not-italic">{negocio.nombre}<br />{negocio.calle}<br />{negocio.ciudad}, {negocio.estado} {negocio.cp}</address>
            <a href={llamar} className={linkPie}>{negocio.telefono}</a>
            <a href={mapa} className={linkPie}>{t.comoLlegar}</a>
          </div>
          <nav aria-label={t.nav.servicios}>
            <p className="font-serif text-xl text-bronce">{t.nav.servicios}</p>
            <ul className="mt-2">{servicios.map((s) => <li key={s.href}><Link href={s.href} className={linkPie}>{s.texto}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t.pie.explora}>
            <p className="font-serif text-xl text-bronce">{t.pie.explora}</p>
            <ul className="mt-2">
              {enlaces.map((e) => <li key={e.href}><Link href={e.href} className={linkPie}>{e.texto}</Link></li>)}
              <li><Link href={ruta("privacidad", idioma)} className={linkPie}>{t.pie.privacidad}</Link></li>
              <li><Link href={ruta("for-ai", idioma)} className={linkPie}>{t.pie.ia}</Link></li>
            </ul>
          </nav>
          <div>
            <p className="font-serif text-xl text-bronce">{t.contacto.redes}</p>
            <div className="mt-2"><Redes className={linkPie} /></div>
          </div>
        </div>
        <p className="caja pb-10 text-sm">{t.pie.aviso}</p>
      </footer>

      <div className="vidrio denso fixed inset-x-0 bottom-0 z-20 flex gap-2 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] lg:hidden">
        <a href={reservar(id)} className="boton oro flex-1">{t.reservar}</a>
        <a href={whatsapp(idioma, tratamiento?.[idioma].nombre)} className="boton linea flex-1">WhatsApp</a>
      </div>
    </>
  );
}
