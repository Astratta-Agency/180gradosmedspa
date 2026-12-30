import { negocio } from "@/content/negocio";
import { textos } from "@/content/textos";
import { testimonios } from "@/content/testimonios";
import type { Idioma } from "@/content/tratamientos";
import { llamar, mapa, whatsapp } from "@/lib/enlaces";
import { Foto } from "./foto";

export function Preguntas({ items }: { items: { p: string; r: string }[] }) {
  return (
    <div data-a="sube" className="border-t border-borde">
      {items.map((q) => (
        <details key={q.p} className="border-b border-borde">
          <summary className="flex items-center justify-between gap-6 py-5">
            <h3 className="!font-sans !text-lg !font-medium !tracking-normal">{q.p}</h3>
            <span className="mas" aria-hidden="true" />
          </summary>
          <p className="max-w-[62ch] pb-6 pr-12 text-suave">{q.r}</p>
        </details>
      ))}
    </div>
  );
}

export function Horario({ idioma }: { idioma: Idioma }) {
  return (
    <dl>
      {textos[idioma].horario.map(([dia, horas]) => (
        <div key={dia} className="flex flex-wrap justify-between gap-x-6 border-b border-borde py-3"><dt>{dia}</dt><dd className="font-medium">{horas}</dd></div>
      ))}
    </dl>
  );
}

export function Visitanos({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  return (
    <div className="grid gap-10 sm:grid-cols-[1fr_1.35fr]">
      <div>
        <h3>{t.inicio.lugar.direccion}</h3>
        <address className="mt-3 not-italic">{negocio.calle}<br />{negocio.ciudad}, {negocio.estado} {negocio.cp}</address>
        <a href={mapa} className="enlace mt-2">{t.comoLlegar}</a><br />
        <a href={llamar} className="enlace">{t.llamar} {negocio.telefono}</a>
      </div>
      <div><h3 className="mb-1">{t.inicio.lugar.horario}</h3><Horario idioma={idioma} /></div>
    </div>
  );
}

export function Reviews({ idioma }: { idioma: Idioma }) {
  const r = textos[idioma].inicio.reviews;
  return (
    <div data-a="sube" className="relative overflow-hidden rounded-[32px] p-3 sm:p-8 lg:p-12">
      <Foto id="cabina" idioma={idioma} sizes="(min-width: 1240px) 1160px, 94vw" />
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgb(243_225_180/.55),rgb(251_250_247/.2))]" />
      <div className="vidrio relative grid items-center gap-8 rounded-[24px] px-6 py-9 sm:px-10 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
        <p className="flex items-baseline gap-3"><span className="font-serif text-[clamp(5rem,10vw,8rem)] leading-[0.9] text-bronce [font-variant-numeric:lining-nums]">{negocio.google.calificacion}</span> {r.de}</p>
        <div><h2>{r.h}</h2><p className="mt-3">{r.cuantas}</p></div>
        <div className="flex flex-wrap gap-3 lg:flex-col">
          <a href={negocio.google.enlace} className="boton oro">{r.leer}</a>
          <a href={negocio.google.enlace} className="enlace justify-center lg:self-center">{r.cuentanos}</a>
        </div>
      </div>
    </div>
  );
}

export function Testimonios({ idioma, tratamiento }: { idioma: Idioma; tratamiento?: string }) {
  const lista = testimonios.filter((x) => !tratamiento || x.tratamiento === tratamiento);
  if (!lista.length) return null;
  const t = textos[idioma].inicio.testimonios;
  return (
    <div className="mb-16">
      <h2>{t.h}</h2><p className="mt-3 text-suave">{t.p}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {lista.map((x) => <figure key={x.nombre + x.fecha} className="rounded-3xl bg-crema p-7"><blockquote lang={x.idioma} className="text-lg">“{x.texto}”</blockquote><figcaption className="mt-4 text-suave">{x.nombre}</figcaption></figure>)}
      </div>
      <p className="mt-4 text-sm text-suave">{t.nota}</p>
    </div>
  );
}

export function Ayuda({ idioma, titulo, texto, nombre }: { idioma: Idioma; titulo: string; texto: string; nombre?: string }) {
  return (
    <div data-a="sube" className="rounded-[4px_28px_28px_28px] bg-arena p-8">
      <h3>{titulo}</h3><p className="mt-2">{texto}</p>
      <a href={whatsapp(idioma, nombre)} className="boton linea mt-6">{textos[idioma].whatsapp}</a>
    </div>
  );
}
