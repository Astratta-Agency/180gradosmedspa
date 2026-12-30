import Image from "next/image";
import Link from "next/link";
import { negocio } from "@/content/negocio";
import { nosotros } from "@/content/nosotros";
import { publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { mapa, mayuscula, reservar, whatsapp } from "@/lib/enlaces";
import { fotos } from "@/lib/fotos";
import { Foto } from "./foto";
import { Ayuda, Preguntas, Reviews, Testimonios, Visitanos } from "./piezas";

const cortos: Record<string, Record<Idioma, string>> = {
  "depilacion-laser": { es: "Láser", en: "Laser" },
  "toxina-botulinica": { es: "Toxina", en: "Relaxers" },
  "rellenos-faciales": { es: "Rellenos", en: "Fillers" },
  "control-de-peso": { es: "Control de peso", en: "Weight" },
};

// Rueda de 18 pastillas que gira sin parar. Es decorativa para el teclado y los
// lectores de pantalla: los mismos enlaces están en el menú y en la lista de abajo.
function Rueda({ idioma }: { idioma: Idioma }) {
  const vueltas = Math.max(1, Math.round(18 / publicados.length));
  const items = Array.from({ length: vueltas }, () => publicados).flat();
  return (
    <ul className="rueda" aria-hidden="true">
      {items.map((x, i) => (
        <li key={i} style={{ "--a": `${(360 / items.length) * i}deg` } as React.CSSProperties}>
          <Link href={x.ruta[idioma]} tabIndex={-1}><Image src={fotos[x.foto].src} alt="" sizes="44px" style={{ objectPosition: fotos[x.foto].pos }} />{cortos[x.id]?.[idioma] ?? x[idioma].nombre}</Link>
        </li>
      ))}
    </ul>
  );
}

function Portada({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  return (
    <section className="bg-arena px-2 sm:px-4">
      <div className="portada relative isolate mx-auto max-w-[1560px] overflow-clip rounded-t-[32px] bg-pared min-[900px]:rounded-t-[56px]">
        <div className="px-6 pt-9 min-[900px]:w-[46%] min-[900px]:pl-[4.5%] min-[900px]:pr-0 min-[900px]:pt-[clamp(40px,8svh,84px)]">
          <h1 className="entra"><span className="block">{t.inicio.titulo[0]}</span> <span className="block">{t.inicio.titulo[1]}</span></h1>
          <p className="entra mt-5 max-w-[34ch] text-[17px] min-[900px]:text-lg" style={{ animationDelay: "0.3s" }}>{t.inicio.sub}</p>
          <div className="entra mt-6 flex flex-wrap gap-3" style={{ animationDelay: "0.4s" }}>
            <a href={reservar()} className="boton oro">{t.reservarCita}</a>
            <a href={whatsapp(idioma)} className="boton linea max-[899px]:!hidden">WhatsApp</a>
          </div>
          <a href={negocio.google.enlace} className="entra mt-5 flex items-center gap-3 min-[1160px]:absolute min-[1160px]:bottom-7 min-[1160px]:left-7 min-[1160px]:mt-0 min-[1160px]:vidrio min-[1160px]:rounded-[28px] min-[1160px]:px-6 min-[1160px]:py-4" style={{ animationDelay: "0.6s" }}>
            <span className="font-serif text-4xl leading-none text-bronce min-[900px]:text-5xl">{negocio.google.calificacion}</span>
            <span className="max-w-[15ch] leading-snug underline decoration-1 underline-offset-4">{t.inicio.calificacion}</span>
          </a>
        </div>
        <div className="relative -z-10 mt-4 h-[450px] min-[900px]:absolute min-[900px]:inset-y-0 min-[900px]:left-[17%] min-[900px]:right-0 min-[900px]:mt-0 min-[900px]:h-auto">
          <Foto id="portada" idioma={idioma} principal sizes="(min-width: 900px) 83vw, 190vw" className="max-[899px]:!object-[54%_0%]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--color-pared)_0%,transparent_14%)] min-[900px]:bg-[linear-gradient(to_right,var(--color-pared)_0%,transparent_30%)]" />
        </div>
        <div className="entra absolute inset-x-0 bottom-0" style={{ animationDelay: "0.5s" }}>
          <Rueda idioma={idioma} />
          <a href="#servicios" className="arco"><svg width="26" height="22" viewBox="0 0 26 22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"><path d="M6 1h14l5 6-12 14L1 7zM1 7h24M9 7l4 14 4-14M6 1l3 6 4-6 4 6 3-6" /></svg>{t.inicio.explorar}</a>
        </div>
        <button type="button" data-pausa aria-pressed="false" aria-label={t.inicio.pausar} className="absolute bottom-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full vidrio min-[900px]:bottom-auto min-[900px]:right-6 min-[900px]:top-6">
          <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true" fill="currentColor"><path className="ico-pausa" d="M1 0h3v14H1zM8 0h3v14H8z" /><path className="ico-sigue" d="M1 0l11 7-11 7z" /></svg>
        </button>
        <div className="entra absolute bottom-7 right-7 hidden rounded-[28px] vidrio px-6 py-4 min-[1160px]:block" style={{ animationDelay: "0.6s" }}>
          <p className="font-medium">{negocio.calle}</p><p>{negocio.ciudad}, {negocio.estado}</p>
          <a href={mapa} className="enlace">{t.comoLlegar}</a>
        </div>
      </div>
    </section>
  );
}

export function Inicio({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const m = t.inicio.mosaico;
  return (
    <>
      <Portada idioma={idioma} />

      <section className="lectura" data-lectura>
        <div className="caja">
          <p className="mx-auto max-w-[24ch] text-center font-serif text-[clamp(1.9rem,4.6vw,3.6rem)] leading-[1.22]">{t.inicio.bienvenida.split(" ").map((x, n) => <span key={n}><span data-palabra>{x}</span> </span>)}</p>
          <a href={negocio.google.enlace} className="mx-auto mt-8 flex min-h-11 w-fit items-center gap-3"><span className="font-serif text-3xl leading-none text-bronce">{negocio.google.calificacion}</span><span className="underline decoration-1 underline-offset-4">{t.inicio.calificacion}</span></a>
        </div>
      </section>

      <section id="servicios" className="caja pb-[clamp(56px,8vw,104px)]">
        <h2 data-a="sube" className="max-w-[18ch]">{t.inicio.trat.h}</h2>
        <p data-a="sube" className="mt-4 max-w-[52ch] text-suave">{t.inicio.trat.p}</p>
        <div className="mt-10 grid gap-3">
          {publicados.map((x, i) => (
            <details key={x.id} data-a="sube" name="tratamientos" className={`rounded-[28px] border border-borde ${i % 2 ? "bg-white" : "bg-crema"}`}>
              <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[28px] px-6 py-6 lg:grid-cols-[1fr_1fr_auto] lg:px-10 lg:py-7">
                <h3 className="!text-[clamp(1.6rem,2.8vw,2.2rem)]">{x[idioma].nombre}</h3>
                <span className="mas lg:order-3" aria-hidden="true" />
                <p className="col-span-2 lg:col-span-1"><span className="text-suave">{x[idioma].frase}</span><br /><span className="font-medium">{mayuscula(x[idioma].precio)}</span></p>
              </summary>
              <div className="grid gap-6 px-6 pb-8 lg:grid-cols-2 lg:px-10 lg:pb-10">
                <div className="relative h-64 overflow-hidden rounded-3xl lg:h-96"><Foto id={x.foto} idioma={idioma} sizes="(min-width: 1024px) 540px, 90vw" /></div>
                <div className="flex flex-col justify-center">
                  <p>{mayuscula(x[idioma].queEs)}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2"><a href={reservar(x.id)} className="boton oro">{t.reservar}</a><Link href={x.ruta[idioma]} className="enlace">{t.ver} {x[idioma].nombre.toLowerCase()}</Link></div>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-crema">
        <div className="caja seccion grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <figure data-a="izq" className="relative h-[460px] overflow-hidden rounded-[200px_200px_32px_32px] lg:h-[640px]">
            <Foto id="alejandra-torrealba" idioma={idioma} sizes="(min-width: 1024px) 580px, 92vw" />
            <figcaption className="vidrio absolute inset-x-4 bottom-4 rounded-[20px] px-6 py-4 font-serif text-xl">{nosotros[idioma].equipo.datos[0]}</figcaption>
          </figure>
          <div data-a="der" className="self-center">
            <h2>{t.inicio.equipo.h}</h2>
            <p className="mt-4 max-w-[46ch] text-lg">{t.inicio.equipo.p}</p>
            {([["Alejandra Torrealba", t.equipo.alejandra], ["Kenamii Larez", t.equipo.kenamii]] as const).map(([n, b]) => (
              <div key={n} className="mt-8 border-t border-borde pt-6"><h3>{n}</h3><p className="text-bronce">{t.equipo.cargo}</p><p className="mt-2 max-w-[52ch]">{b}</p></div>
            ))}
            <Link href={ruta("nosotros", idioma)} className="boton linea mt-8">{t.inicio.equipo.cta}</Link>
          </div>
        </div>
      </section>

      <section className="caja seccion">
        <h2 data-a="sube" className="max-w-[16ch]">{m.h}</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-[300px_300px]">
          <div data-a="izq" className="relative h-72 overflow-hidden rounded-[32px] lg:col-span-7 lg:h-auto"><Foto id="letrero-recepcion" idioma={idioma} sizes="(min-width: 1024px) 680px, 92vw" /></div>
          <div data-a="der" className="relative flex min-h-80 items-end overflow-hidden rounded-[32px] p-4 lg:col-span-5 lg:min-h-0"><Foto id="cuidado-facial" idioma={idioma} sizes="(min-width: 1024px) 500px, 92vw" /><div className="vidrio relative w-full rounded-[20px] px-6 py-5"><h3>{m.decides[0]}</h3><p className="mt-1">{m.decides[1]}</p></div></div>
          <div data-a="izq" className="flex flex-col justify-end rounded-[4px_32px_32px_32px] bg-arena p-8 lg:col-span-4"><h3>{m.idioma[0]}</h3><p className="mt-3">{m.idioma[1]}</p></div>
          <div data-a="der" className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[32px] p-4 lg:col-span-8 lg:min-h-0">
            <Foto id="rincon-cafe" idioma={idioma} sizes="(min-width: 1024px) 780px, 92vw" />
            <div className="vidrio relative rounded-[20px] px-6 py-5 sm:self-start"><h3>{m.pausa[0]}</h3><p className="mt-1">{m.pausa[1]}</p></div>
          </div>
        </div>
      </section>

      <section className="border-y border-borde">
        <div className="caja seccion">
          <h2 data-a="sube">{t.inicio.visita.h}</h2>
          <ol className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-14">
            {t.inicio.visita.pasos.map(([a, b], i) => (
              <li key={a} data-a="sube" style={{ transitionDelay: `${i * 0.12}s` }} className="grid grid-cols-[auto_1fr] items-baseline gap-x-5"><span aria-hidden="true" className="font-serif text-5xl text-bronce">{i + 1}</span><div><h3>{a}</h3><p className="mt-2 text-suave">{b}</p></div></li>
            ))}
          </ol>
          <a href={reservar()} className="boton oro mt-12">{t.reservarCita}</a>
        </div>
      </section>

      <section className="caja seccion"><Testimonios idioma={idioma} /><Reviews idioma={idioma} /></section>

      <section id="preguntas" className="caja grid gap-10 pb-[clamp(56px,8vw,104px)] lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div data-a="izq"><h2>{t.inicio.preguntas.h}</h2><div className="mt-8 hidden lg:block"><Ayuda idioma={idioma} titulo={t.inicio.preguntas.ayuda[0]} texto={t.inicio.preguntas.ayuda[1]} /></div></div>
        <Preguntas items={t.inicio.preguntas.items} />
        <div className="lg:hidden"><Ayuda idioma={idioma} titulo={t.inicio.preguntas.ayuda[0]} texto={t.inicio.preguntas.ayuda[1]} /></div>
      </section>

      <section className="bg-crema">
        <div className="caja seccion grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20">
          <div data-a="izq" className="relative h-80 overflow-hidden rounded-[32px] lg:h-[480px]"><Foto id="pasillo" idioma={idioma} sizes="(min-width: 1024px) 460px, 92vw" /></div>
          <div data-a="der"><h2 className="mb-10">{t.inicio.lugar.h}</h2><Visitanos idioma={idioma} /></div>
        </div>
      </section>
    </>
  );
}
