import Image from "next/image";
import Link from "next/link";
import { negocio } from "@/content/negocio";
import { publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { mayuscula, reservar, whatsapp } from "@/lib/enlaces";
import { fotos } from "@/lib/fotos";
import { Foto } from "./foto";
import { Ayuda, Preguntas, Reviews, Testimonios, Visitanos } from "./piezas";

const cortos: Record<string, Record<Idioma, string>> = {
  "pedicure-clinico": { es: "Pedicure", en: "Pedicure" },
  faciales: { es: "Faciales", en: "Facials" },
  "depilacion-laser": { es: "Láser", en: "Laser" },
  "toxina-botulinica": { es: "Toxina", en: "Relaxers" },
  "rellenos-faciales": { es: "Rellenos", en: "Fillers" },
  "control-de-peso": { es: "Peso", en: "Weight" },
};

function Portada({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  const paso = publicados.length > 1 ? 130 / (publicados.length - 1) : 0;
  return (
    <section className="px-2 pt-2 sm:px-4 sm:pt-4">
      <div className="oscuro relative isolate mx-auto flex max-w-[1560px] flex-col overflow-hidden rounded-[32px] bg-negro text-hueso min-[900px]:min-h-[max(740px,min(860px,calc(100svh-124px)))] min-[900px]:rounded-[44px]">
        <div className="relative z-10 px-6 pt-8 min-[900px]:w-[54%] min-[900px]:px-[5%] min-[900px]:pt-16">
          <h1><span className="block">{t.inicio.titulo[0]}</span> <span className="block">{t.inicio.titulo[1]}</span></h1>
          <p className="mt-5 max-w-[42ch] text-[17px]">{t.inicio.sub}</p>
          <a href={whatsapp(idioma)} className="enlace mt-2 text-champagne">{t.whatsapp}</a>
        </div>
        <div className="relative mt-4 h-[440px] min-[900px]:absolute min-[900px]:inset-0 min-[900px]:mt-0 min-[900px]:h-auto">
          <div className="absolute inset-0 min-[900px]:left-[38%]">
            <Foto id="portada-facial" idioma={idioma} principal sizes="(min-width: 900px) 62vw, 100vw" />
            <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0d0d0d_0%,transparent_14%,transparent_38%,rgb(13_13_13/.92)_82%)] min-[900px]:bg-[linear-gradient(to_right,#0d0d0d_0%,rgb(13_13_13/.55)_16%,transparent_36%)]" />
          </div>
          <ul className="abanico" aria-label={t.nav.servicios}>
            {publicados.map((x, i) => {
              const a = -65 + paso * i;
              return (
                <li key={x.id} className={a < 0 ? "izq" : "der"} style={{ "--a": `${a}deg`, "--i": i } as React.CSSProperties}>
                  <Link href={x.ruta[idioma]} aria-label={x[idioma].nombre}><Image src={fotos[x.foto].src} alt="" sizes="44px" />{cortos[x.id]?.[idioma] ?? x[idioma].nombre}</Link>
                </li>
              );
            })}
          </ul>
          <div className="arco"><a href={reservar()} className="boton oro">{t.reservarCita}</a></div>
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

      <section className="caja seccion grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">
        <p className="max-w-[34ch] font-serif text-[clamp(1.55rem,3vw,2.35rem)] leading-[1.3] text-balance">{t.inicio.bienvenida}</p>
        <a href={negocio.google.enlace} className="flex items-center gap-4 lg:pb-2"><span className="font-serif text-6xl leading-none text-bronce">{negocio.google.calificacion}</span><span className="max-w-[16ch] underline decoration-1 underline-offset-4">{t.inicio.calificacion}</span></a>
      </section>

      <section id="servicios" className="caja pb-[clamp(56px,8vw,104px)]">
        <h2 className="max-w-[18ch]">{t.inicio.trat.h}</h2>
        <p className="mt-4 max-w-[52ch] text-suave">{t.inicio.trat.p}</p>
        <div className="mt-10 grid gap-3">
          {publicados.map((x, i) => (
            <details key={x.id} name="tratamientos" className={`rounded-[28px] border border-borde ${i % 2 ? "bg-white" : "bg-crema"}`}>
              <summary className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 rounded-[28px] px-6 py-6 lg:grid-cols-[1fr_1fr_auto] lg:px-10 lg:py-7">
                <h3 className="!text-[clamp(1.6rem,2.8vw,2.2rem)]">{x[idioma].nombre}</h3>
                <span className="mas lg:order-3" aria-hidden="true" />
                <p className="col-span-2 lg:col-span-1"><span className="text-suave">{x[idioma].frase}</span><br /><span className="font-medium">{mayuscula(x[idioma].precio)}</span></p>
              </summary>
              <div className="grid gap-6 px-6 pb-8 lg:grid-cols-2 lg:px-10 lg:pb-10">
                <div className="relative h-56 overflow-hidden rounded-3xl lg:h-72"><Foto id={x.foto} idioma={idioma} sizes="(min-width: 1024px) 540px, 90vw" /></div>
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
          <figure className="relative h-[460px] overflow-hidden rounded-[200px_200px_32px_32px] lg:h-[640px]">
            <Foto id="alejandra-torrealba" idioma={idioma} sizes="(min-width: 1024px) 580px, 92vw" />
          </figure>
          <div className="self-center">
            <h2>{t.inicio.equipo.h}</h2>
            <p className="mt-4 max-w-[46ch] text-lg">{t.inicio.equipo.p}</p>
            {([["Alejandra Torrealba", t.equipo.alejandra], ["Kenamii Larez", t.equipo.kenamii]] as const).map(([n, b]) => (
              <div key={n} className="mt-8 border-t border-borde pt-6"><h3>{n}</h3><p className="text-bronce">{t.equipo.cargo}</p><p className="mt-2 max-w-[52ch]">{b}</p></div>
            ))}
            <Link href={ruta("equipo", idioma)} className="boton linea mt-8">{t.inicio.equipo.cta}</Link>
          </div>
        </div>
      </section>

      <section className="caja seccion">
        <h2 className="max-w-[16ch]">{m.h}</h2>
        <div className="mt-10 grid gap-4 lg:grid-cols-12 lg:grid-rows-[300px_300px]">
          <div className="relative h-72 overflow-hidden rounded-[32px] lg:col-span-7 lg:h-auto"><Foto id="letrero-recepcion" idioma={idioma} sizes="(min-width: 1024px) 680px, 92vw" /></div>
          <div className="flex flex-col justify-end rounded-[32px] bg-negro p-8 text-hueso lg:col-span-5"><h3 className="!text-4xl text-champagne">{m.decides[0]}</h3><p className="mt-3 max-w-[34ch]">{m.decides[1]}</p></div>
          <div className="flex flex-col justify-end rounded-[4px_32px_32px_32px] bg-arena p-8 lg:col-span-4"><h3>{m.idioma[0]}</h3><p className="mt-3">{m.idioma[1]}</p></div>
          <div className="relative flex min-h-80 flex-col justify-end overflow-hidden rounded-[32px] p-8 text-hueso lg:col-span-8 lg:min-h-0">
            <Foto id="rincon-cafe" idioma={idioma} sizes="(min-width: 1024px) 780px, 92vw" />
            <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(13_13_13/.94)_12%,rgb(13_13_13/.1)_72%)]" />
            <h3 className="relative">{m.pausa[0]}</h3><p className="relative mt-2">{m.pausa[1]}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-borde">
        <div className="caja seccion">
          <h2>{t.inicio.visita.h}</h2>
          <ol className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-14">
            {t.inicio.visita.pasos.map(([a, b], i) => (
              <li key={a} className="grid grid-cols-[auto_1fr] items-baseline gap-x-5"><span aria-hidden="true" className="font-serif text-5xl text-bronce">{i + 1}</span><div><h3>{a}</h3><p className="mt-2 text-suave">{b}</p></div></li>
            ))}
          </ol>
          <a href={reservar()} className="boton oro mt-12">{t.reservarCita}</a>
        </div>
      </section>

      <section className="caja seccion"><Testimonios idioma={idioma} /><Reviews idioma={idioma} /></section>

      <section id="preguntas" className="caja grid gap-10 pb-[clamp(56px,8vw,104px)] lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div><h2>{t.inicio.preguntas.h}</h2><div className="mt-8 hidden lg:block"><Ayuda idioma={idioma} titulo={t.inicio.preguntas.ayuda[0]} texto={t.inicio.preguntas.ayuda[1]} /></div></div>
        <Preguntas items={t.inicio.preguntas.items} />
        <div className="lg:hidden"><Ayuda idioma={idioma} titulo={t.inicio.preguntas.ayuda[0]} texto={t.inicio.preguntas.ayuda[1]} /></div>
      </section>

      <section className="bg-crema">
        <div className="caja seccion grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20">
          <div className="relative h-80 overflow-hidden rounded-[32px] lg:h-[480px]"><Foto id="pasillo" idioma={idioma} sizes="(min-width: 1024px) 460px, 92vw" /></div>
          <div><h2 className="mb-10">{t.inicio.lugar.h}</h2><Visitanos idioma={idioma} /></div>
        </div>
      </section>
    </>
  );
}
