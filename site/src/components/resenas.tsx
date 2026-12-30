import { negocio } from "@/content/negocio";
import { resenas } from "@/content/resenas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { Foto } from "./foto";
import { Icono } from "./iconos";

function Estrellas({ n, etiqueta }: { n: number; etiqueta: string }) {
  return (
    <span role="img" aria-label={etiqueta} className="flex gap-1 text-bronce">
      {Array.from({ length: n }, (_, i) => <Icono key={i} n="estrella" className="size-4 fill-current" />)}
    </span>
  );
}

// Como en Dermato: tarjetas que se deslizan y foto con la calificación. Sin movimiento automático.
export function Resenas({ idioma }: { idioma: Idioma }) {
  const r = textos[idioma].inicio.reviews;
  const mes = new Intl.DateTimeFormat(idioma === "es" ? "es-US" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" });
  const lista = [...resenas].sort((a, b) => Number(b.idioma === idioma) - Number(a.idioma === idioma));
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
      <div data-carrusel className="flex min-w-0 flex-col justify-between gap-8 lg:gap-10">
        <div data-a="sube" className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="resenas" className="max-w-[14ch]">{r.h}</h2>
          <div className="flex gap-3">
            {([-1, 1] as const).map((d) => (
              <button key={d} type="button" data-mover={d} aria-label={d < 0 ? r.anterior : r.siguiente} className="red grid size-12 place-items-center rounded-full bg-arena text-bronce aria-disabled:opacity-40">
                <Icono n={d < 0 ? "atras" : "adelante"} />
              </button>
            ))}
          </div>
        </div>
        <ul data-pista tabIndex={0} role="list" aria-labelledby="resenas" className="pista flex snap-x snap-mandatory gap-4 overflow-x-auto rounded-3xl">
          {lista.map((x) => (
            <li key={x.nombre} className="flex w-[88%] flex-none snap-start flex-col rounded-3xl border border-borde bg-white p-6 sm:w-[calc(50%-8px)] sm:p-7">
              <Estrellas n={x.estrellas} etiqueta={`${x.estrellas} ${r.de}`} />
              <blockquote lang={x.idioma} className="mb-8 mt-4">{x.texto}</blockquote>
              <div className="mt-auto flex items-center gap-3">
                <span aria-hidden="true" className="grid size-11 flex-none place-items-center rounded-full bg-champagne font-serif text-xl text-[#4a370c]">{x.nombre[0].toUpperCase()}</span>
                <p className="leading-snug"><span className="font-medium">{x.nombre}</span><br /><span className="text-sm text-suave">Google · {mes.format(new Date(`${x.fecha}-15`))}</span></p>
              </div>
            </li>
          ))}
        </ul>
        <p className="text-sm text-suave">{r.nota}</p>
      </div>
      <div data-a="sube" className="relative flex min-h-[440px] items-end overflow-hidden rounded-[32px] p-4">
        <div className="absolute inset-x-0 bottom-0 top-0 lg:-top-36"><Foto id="cabina" idioma={idioma} sizes="(min-width: 1024px) 480px, 94vw" /></div>
        <div className="vidrio relative flex w-full flex-col items-center gap-2 rounded-[24px] px-5 py-7 text-center">
          <p><span className="font-serif text-7xl leading-none text-bronce [font-variant-numeric:lining-nums]">{negocio.google.calificacion}</span> {r.de}</p>
          <p className="text-sm">{r.cuantas}</p>
          <a href={negocio.google.enlace} className="boton oro mt-3">{r.leer}</a>
          <a href={negocio.google.enlace} className="enlace">{r.cuentanos}</a>
        </div>
      </div>
    </div>
  );
}
