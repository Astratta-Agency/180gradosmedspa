import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { negocio } from "@/content/negocio";
import { paginas, publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import logo from "@/fotos/logo-180.png";
import { aJson, datosNegocio } from "@/lib/datos-google";
import { llamar, mapa, reservar, whatsapp } from "@/lib/enlaces";
import { Animaciones } from "./animaciones";
import { BarraIa } from "./barra-ia";
import { Encabezado } from "./encabezado";
import { Foto } from "./foto";
import { Icono, type NombreIcono } from "./iconos";

const redes: NombreIcono[] = ["Instagram", "TikTok", "Facebook"];
const cuadro = "grid size-11 flex-none place-items-center rounded-[12px] bg-arena text-bronce";

export function Redes({ idioma }: { idioma: Idioma }) {
  return <ul aria-label={textos[idioma].contacto.redes} className="flex gap-2.5">{negocio.redes.map((r, i) => <li key={r}><a href={r} aria-label={redes[i]} className={`${cuadro} red`}><Icono n={redes[i]} /></a></li>)}</ul>;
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
  const conCierre = !["for-ai", "privacidad", "terminos"].includes(id);
  const contacto: [NombreIcono, string, ReactNode][] = [
    ["lugar", mapa, <><span className="whitespace-nowrap">{negocio.calle}</span><br />{negocio.ciudad}, {negocio.estado} {negocio.cp}</>],
    ["telefono", llamar, negocio.telefono],
    ["chat", whatsapp(idioma, tratamiento?.[idioma].nombre), "WhatsApp"],
  ];
  const linkPie = "flex min-h-11 items-center hover:text-bronce";

  return (
    <>
      <a href="#contenido" className="boton oro absolute left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">{t.nav.saltar}</a>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: aJson([datosNegocio, ...datos]) }} />
      {id !== "for-ai" && <BarraIa idioma={idioma} />}
      <Encabezado inicio={inicio} reservar={{ texto: t.reservar, href: reservar(id) }} otro={{ texto: t.nav.otroIdioma, href: pagina.ruta[otro], lang: otro }} servicios={[...servicios, { texto: t.nav.todos, href: ruta("servicios", idioma) }]} enlaces={enlaces} t={t.nav} />
      <Animaciones key={`${idioma}-${id}`} />
      <main id="contenido" tabIndex={-1} className="overflow-x-clip outline-none">{children}</main>

      <footer className="relative pb-28 lg:pb-0">
        {conCierre && (
          <>
            <div className="absolute inset-x-2 top-0 sm:inset-x-4">
              <div className="funde relative mx-auto h-[700px] max-w-[1560px] overflow-hidden rounded-t-[32px] bg-[#f4ead3] lg:rounded-t-[56px]">
                <div className="funde-lado absolute inset-x-0 bottom-0 h-[350px] lg:left-auto lg:h-full lg:w-[66%]">
                  <Foto id="letrero-recepcion" idioma={idioma} sizes="(min-width: 1024px) 66vw, 96vw" className="!object-[50%_57%] lg:!object-[50%_80%]" />
                  <div className="absolute inset-0 bg-[#f4ead3]/30" />
                </div>
              </div>
            </div>
            <div className="caja relative flex min-h-[700px] flex-col items-start pt-16 lg:min-h-[620px] lg:justify-center lg:pt-0">
              <h2 data-a="sube" className="max-w-[13ch] !text-[clamp(2.5rem,5.6vw,4.4rem)]">{t.inicio.cierre[0]}</h2>
              <p data-a="sube" className="mt-5 max-w-[40ch] text-lg">{t.inicio.cierre[1]}</p>
              <div data-a="sube" className="mt-9 flex flex-wrap gap-3">
                <a href={reservar(id)} className="boton oro">{t.reservarCita}</a>
                <Link href={ruta("servicios", idioma)} className="boton vidrio">{t.nav.todos}</Link>
              </div>
            </div>
          </>
        )}
        <div className={`caja relative grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.4fr_1fr_.8fr_auto] ${conCierre ? "pt-6" : "border-t border-borde pt-16"}`}>
          <div className="max-sm:col-span-2">
            <Link href={inicio} className="inline-flex min-h-11 items-center"><Image src={logo} alt={negocio.nombre} sizes="184px" className="logo h-auto w-[172px]" /></Link>
            <p className="mt-4 max-w-[34ch]">{t.pie.lema}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5">
              <li><a href={negocio.google.enlace} className={`${linkPie} gap-2`}><Icono n="estrella" className="size-5 text-bronce" />{t.pie.google}</a></li>
              <li className="flex min-h-11 items-center gap-2"><Icono n="idioma" className="size-5 text-bronce" />{t.trat.idiomasV}</li>
            </ul>
          </div>
          <nav aria-label={t.nav.servicios}>
            <p className="font-serif text-[1.4rem]">{t.nav.servicios}</p>
            <ul className="mt-2">{servicios.map((s) => <li key={s.href}><Link href={s.href} className={linkPie}>{s.texto}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t.pie.explora}>
            <p className="font-serif text-[1.4rem]">{t.pie.explora}</p>
            <ul className="mt-2">
              {enlaces.map((e) => <li key={e.href}><Link href={e.href} className={linkPie}>{e.texto}</Link></li>)}
              <li><Link href={ruta("privacidad", idioma)} className={linkPie}>{t.pie.privacidad}</Link></li>
              <li><Link href={ruta("terminos", idioma)} className={linkPie}>{t.pie.terminos}</Link></li>
              <li><Link href={ruta("for-ai", idioma)} className={linkPie}>{t.pie.ia}</Link></li>
            </ul>
          </nav>
          <div className="max-sm:col-span-2">
            <p className="font-serif text-[1.4rem]">{t.pie.visitanos}</p>
            <address className="mt-3 grid gap-2.5 not-italic">{contacto.map(([n, href, x]) => <a key={n} href={href} className="flex min-h-11 items-center gap-3 hover:text-bronce"><span className={cuadro}><Icono n={n} /></span><span>{x}</span></a>)}</address>
          </div>
        </div>
        <p className="caja relative mt-14 text-sm text-suave">{t.pie.aviso}</p>
        <div className="caja relative mt-6 pb-10">
          <div className="flex flex-col items-center gap-5 border-t border-borde pt-8 text-center lg:grid lg:grid-cols-[1fr_auto_1fr] lg:text-left">
            <p>{t.pie.hecho} <a href="https://astrattaagency.com" className="enlace">Astratta Agency</a></p>
            <Redes idioma={idioma} />
            <p className="lg:text-right">© {new Date().getFullYear()} {negocio.nombre}. {t.pie.derechos}</p>
          </div>
        </div>
      </footer>

      <button type="button" data-subir aria-label={t.nav.subir} title={t.nav.subir} className="subir vidrio denso">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 15V3M4 8l5-5 5 5" /></svg>
      </button>

      <div className="vidrio denso fixed inset-x-0 bottom-0 z-20 flex gap-2 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] lg:hidden">
        <a href={reservar(id)} className="boton oro flex-1">{t.reservar}</a>
        <a href={whatsapp(idioma, tratamiento?.[idioma].nombre)} className="boton linea flex-1">WhatsApp</a>
      </div>
    </>
  );
}
