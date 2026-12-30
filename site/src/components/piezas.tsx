import { negocio } from "@/content/negocio";
import { textos } from "@/content/textos";
import { testimonios } from "@/content/testimonios";
import type { Idioma } from "@/content/tratamientos";
import { llamar, mapa, whatsapp } from "@/lib/enlaces";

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
    <div data-a="sube" className="oscuro grid items-center gap-8 rounded-[32px] bg-negro px-6 py-10 text-hueso sm:px-12 sm:py-14 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
      <p className="flex items-baseline gap-3"><span className="font-serif text-[clamp(5rem,11vw,8.5rem)] leading-[0.9] text-champagne">{negocio.google.calificacion}</span> {r.de}</p>
      <div><h2>{r.h}</h2><p className="mt-3 text-humo">{r.cuantas}</p></div>
      <div className="flex flex-wrap gap-3 lg:flex-col">
        <a href={negocio.google.enlace} className="boton linea text-champagne">{r.leer}</a>
        <a href={negocio.google.enlace} className="enlace justify-center text-champagne lg:self-center">{r.cuentanos}</a>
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
