import Link from "next/link";
import { legal } from "@/content/legal";
import { negocio } from "@/content/negocio";
import { publicados } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { llamar, mapa, mayuscula, reservar, whatsapp } from "@/lib/enlaces";
import { Foto } from "./foto";
import { Redes } from "./marco";
import { Ayuda, Visitanos } from "./piezas";

export function Titular({ h, p }: { h: string; p?: string }) {
  return <div className="caja pt-14 pb-10 lg:pt-24 lg:pb-14"><h1 className="entra max-w-[16ch]">{h}</h1>{p && <p className="mt-5 max-w-[52ch] text-lg">{p}</p>}</div>;
}

export function Servicios({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  return (
    <>
      <Titular h={t.servicios.h} p={t.servicios.p} />
      <ul className="caja grid gap-4 md:grid-cols-6">
        {publicados.map((x, i) => (
          <li key={x.id} data-a={i % 2 ? "der" : "izq"} className={`group relative flex flex-col overflow-hidden rounded-[32px] border border-borde bg-white md:col-span-3 ${[0, 3, 4].includes(i) ? "lg:col-span-4 lg:min-h-[420px] lg:flex-row" : "lg:col-span-2"}`}>
            <div className={`relative h-72 ${[0, 3, 4].includes(i) ? "lg:h-auto lg:w-[54%]" : ""}`}><Foto tarjeta id={x.foto} idioma={idioma} sizes="(min-width: 1024px) 780px, (min-width: 768px) 50vw, 94vw" /></div>
            <div className={`flex flex-1 flex-col p-7 ${[0, 3, 4].includes(i) ? "lg:justify-center" : ""}`}>
              <h2 className="!text-3xl"><Link href={x.ruta[idioma]} className="after:absolute after:inset-0 after:rounded-[32px] group-hover:text-bronce">{x[idioma].nombre}</Link></h2>
              <p className="mt-2 text-suave">{x[idioma].frase}</p>
              <p className="pt-4 font-medium">{mayuscula(x[idioma].precio)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="caja seccion grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Ayuda idioma={idioma} titulo={t.servicios.duda[0]} texto={t.servicios.duda[1]} />
        <a href={reservar()} className="boton oro justify-self-start">{t.servicios.menu}</a>
      </div>
    </>
  );
}

export function Contacto({ idioma }: { idioma: Idioma }) {
  const t = textos[idioma];
  return (
    <>
      <Titular h={t.contacto.h} p={t.contacto.p} />
      <div className="caja -mt-2 flex flex-wrap gap-3 pb-14"><a href={whatsapp(idioma)} className="boton oro">{t.whatsapp}</a><a href={llamar} className="boton linea">{t.llamar}</a><a href={mapa} className="boton linea">{t.comoLlegar}</a></div>
      <section className="bg-crema"><div className="caja seccion grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-20">
        <div data-a="izq" className="relative h-80 overflow-hidden rounded-[32px] lg:h-[460px]"><Foto id="letrero-recepcion" idioma={idioma} sizes="(min-width: 1024px) 460px, 92vw" /></div>
        <div><Visitanos idioma={idioma} /><h2 className="mt-12 !text-2xl">{t.contacto.redes}</h2><div className="mt-4"><Redes idioma={idioma} /></div></div>
      </div></section>
    </>
  );
}

function Legal({ id, idioma }: { id: keyof typeof legal; idioma: Idioma }) {
  const c = legal[id][idioma];
  const fecha = new Intl.DateTimeFormat(idioma === "es" ? "es-US" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(negocio.revisado));
  return (
    <>
      <Titular h={c.h} p={c.p} />
      <div className="caja pb-24">
        <p className="text-suave">{textos[idioma].actualizado} <time dateTime={negocio.revisado}>{fecha}</time></p>
        <div className="mt-10 grid gap-10">{c.bloques.map(([h, parrafos]) => <section key={h} className="max-w-[62ch]"><h2 className="!text-2xl">{h}</h2>{parrafos.map((x) => <p key={x} className="mt-3">{x}</p>)}</section>)}</div>
        <div className="mt-12 flex flex-wrap gap-3"><a href={whatsapp(idioma)} className="boton oro">{textos[idioma].whatsapp}</a><a href={llamar} className="boton linea">{negocio.telefono}</a></div>
      </div>
    </>
  );
}

export const Privacidad = ({ idioma }: { idioma: Idioma }) => <Legal id="privacidad" idioma={idioma} />;
export const Terminos = ({ idioma }: { idioma: Idioma }) => <Legal id="terminos" idioma={idioma} />;
