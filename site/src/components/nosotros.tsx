import Image from "next/image";
import Link from "next/link";
import { colaboradora } from "@/content/colaboradora";
import { negocio } from "@/content/negocio";
import { nosotros } from "@/content/nosotros";
import { publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { mayuscula } from "@/lib/enlaces";
import { Foto } from "./foto";
import { Titular } from "./paginas";
import { Preguntas, Visitanos } from "./piezas";

const cinta = ["portada", "analisis-piel", "pedicure-clinico", "letrero-recepcion", "cuidado-facial", "rincon-cafe"];

export function Nosotros({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const n = nosotros[idioma];
  const cifras = [["23+", n.cifras.anos], [2023, n.cifras.abiertos], ["100+", n.cifras.casos], [negocio.google.calificacion, n.cifras.google]];
  const punto = ([h, p]: [string, string]) => <div key={h}><h3>{h}</h3><p className="mt-2 text-suave">{p}</p></div>;

  return (
    <>
      <Titular h={n.h} p={n.p} />
      <section aria-label={n.fotos} className="relative">
        <div className="cinta"><div className="flex w-max">
          {[0, 1].map((v) => (
            <ul key={v} aria-hidden={v === 1 || undefined} className="flex">
              {cinta.map((f, i) => <li key={f} className={`relative mr-4 h-[300px] overflow-hidden rounded-[32px] lg:h-[400px] ${i % 2 ? "w-[230px] lg:w-[300px]" : "w-[300px] lg:w-[430px]"}`}><Foto id={f} idioma={idioma} principal={v === 0 && i < 2} sizes="(min-width: 1024px) 600px, 450px" /></li>)}
            </ul>
          ))}
        </div></div>
        <button type="button" data-pausa aria-pressed="false" aria-label={n.pausar} className="absolute bottom-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full vidrio lg:right-8">
          <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true" fill="currentColor"><path className="ico-pausa" d="M1 0h3v14H1zM8 0h3v14H8z" /><path className="ico-sigue" d="M1 0l11 7-11 7z" /></svg>
        </button>
      </section>

      <section className="caja seccion grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <h2 data-a="izq" className="max-w-[12ch]">{n.quienes.h}</h2>
        <div data-a="der" className="max-w-[60ch] space-y-5 text-lg">
          {n.quienes.parrafos.map((p) => <p key={p}>{p}</p>)}
          <Link href={ruta("servicios", idioma)} className="boton linea mt-3 text-base">{n.quienes.cta}</Link>
        </div>
      </section>

      <section className="bg-crema"><div className="caja seccion">
        <div data-a="sube"><h2>{n.equipo.h}</h2><p className="mt-4 max-w-[52ch] text-lg">{n.equipo.p}</p></div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16">
          <div data-a="izq" className="relative h-[460px] overflow-hidden rounded-[32px] lg:h-[640px]"><Foto id="alejandra-torrealba" idioma={idioma} sizes="(min-width: 1024px) 600px, 92vw" /><p className="vidrio absolute inset-x-4 bottom-4 rounded-[20px] px-6 py-4 font-serif text-xl">{n.equipo.datos[0]}</p></div>
          <div data-a="der">
            <h3 className="!text-[clamp(1.9rem,3.6vw,2.9rem)]">Alejandra Torrealba</h3><p className="mt-1 text-bronce">{t.equipo.cargo}</p>
            <p className="mt-5 max-w-[48ch] text-lg">{t.equipo.alejandra}</p>
            <ul className="mt-6">{n.equipo.datos.slice(1).map((d) => <li key={d} className="flex items-center gap-4 border-t border-borde py-3"><svg width="20" height="17" viewBox="0 0 26 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className="flex-none text-bronce"><path d="M6 1h14l5 6-12 14L1 7zM1 7h24" /></svg>{d}</li>)}</ul>
          </div>
        </div>
        {colaboradora && (
          <div data-a="sube" className="mt-10 grid items-center gap-6 rounded-[32px] bg-white p-4 sm:grid-cols-[260px_1fr] sm:gap-10 lg:mt-14">
            <div className="relative h-80 overflow-hidden rounded-[20px]"><Image src={colaboradora.foto} alt={colaboradora.textos[idioma].alt} fill sizes="(min-width: 640px) 260px, 88vw" className="object-cover object-[55%_0%]" /></div>
            <div className="px-3 pb-4 sm:p-0"><h3>{colaboradora.nombre}</h3><p className="text-bronce">{colaboradora.textos[idioma].cargo}</p><p className="mt-3 max-w-[52ch]">{colaboradora.textos[idioma].bio}</p></div>
          </div>
        )}
      </div></section>

      <section className="caja seccion !pb-0">
        <div data-a="sube" className="relative overflow-hidden rounded-[32px] px-3 py-10 sm:px-8 lg:px-12 lg:py-14">
          <Foto id="letrero-recepcion" idioma={idioma} sizes="(min-width: 1240px) 1160px, 94vw" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(251_250_247/.93),rgb(243_225_180/.6)_55%,rgb(251_250_247/.88))]" />
          <h2 className="relative text-center">{n.cifras.h}</h2>
          <dl className="relative mt-10 grid grid-cols-2 gap-3 text-center lg:grid-cols-4">
            {cifras.map(([v, d]) => <div key={d} className="vidrio flex flex-col-reverse justify-end rounded-[24px] px-3 py-7"><dt className="mx-auto mt-2 max-w-[16ch]">{d}</dt><dd className="font-serif text-[clamp(2.9rem,6vw,4.9rem)] leading-none text-bronce [font-variant-numeric:lining-nums]">{v}</dd></div>)}
          </dl>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6"><p className="text-sm">{n.cifras.fecha}</p><a href={negocio.google.enlace} className="enlace">{n.cifras.leer}</a></div>
        </div>
      </section>

      <section className="caja seccion">
        <div data-a="sube" className="text-center"><h2>{n.cuidado.h}</h2><p className="mt-4 text-lg">{n.cuidado.p}</p></div>
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1fr_360px_1fr] lg:items-center lg:gap-14">
          <div data-a="izq" className="grid gap-10 lg:gap-16 lg:text-right">{n.cuidado.puntos.slice(0, 2).map(punto)}</div>
          <div data-a="sube" className="relative h-[420px] overflow-hidden rounded-[180px] max-lg:order-first md:max-lg:col-span-2 md:max-lg:mx-auto md:max-lg:w-[340px] lg:h-[500px]"><Foto id="portada" idioma={idioma} sizes="700px" className="!object-[62%_50%]" /></div>
          <div data-a="der" className="grid gap-10 lg:gap-16">{n.cuidado.puntos.slice(2).map(punto)}</div>
        </div>
      </section>

      <section className="bg-arena"><div className="caja seccion">
        <div data-a="sube" className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16"><h2 className="max-w-[14ch]">{n.espacio.h}</h2><p className="max-w-[48ch] text-lg">{n.espacio.p}</p></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          {n.espacio.fotos.map(([f, d], i) => <figure key={f} data-a="sube" style={{ transitionDelay: `${i * 0.12}s` }} className={i === 0 ? "sm:max-lg:col-span-2" : ""}><div className="relative h-80 overflow-hidden rounded-[32px] sm:h-[420px] lg:h-[440px]"><Foto id={f} idioma={idioma} sizes="(min-width: 1024px) 520px, 94vw" /></div><figcaption className="mt-3">{d}</figcaption></figure>)}
        </div>
      </div></section>

      <section className="caja seccion">
        <div data-a="sube"><h2>{n.trat.h}</h2><p className="mt-4 text-lg">{n.trat.p}</p></div>
        <ul data-a="sube" className="mt-8 grid border-t border-borde md:grid-cols-2 md:gap-x-16">
          {publicados.map((x) => <li key={x.id} className="border-b border-borde"><Link href={x.ruta[idioma]} className="group flex min-h-24 flex-col justify-center py-4"><span className="font-serif text-2xl group-hover:text-bronce">{x[idioma].nombre} {t.en}</span><span className="text-suave">{mayuscula(x[idioma].precio)}</span></Link></li>)}
        </ul>
      </section>

      <section className="bg-crema"><div className="caja seccion grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <h2 data-a="izq">{n.preguntas.h}</h2><Preguntas items={n.preguntas.items} />
      </div></section>

      <section className="caja seccion grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div data-a="izq"><h2>{n.visita.h}</h2><p className="mt-4 max-w-[36ch] text-lg">{n.visita.p}</p></div>
        <div data-a="der"><Visitanos idioma={idioma} /></div>
      </section>
    </>
  );
}
