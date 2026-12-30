import Link from "next/link";
import { definiciones } from "@/content/definiciones";
import { negocio } from "@/content/negocio";
import { publicados, ruta } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma, Tratamiento as T } from "@/content/tratamientos";
import { mayuscula, reservar, whatsapp } from "@/lib/enlaces";
import { fotos } from "@/lib/fotos";
import { Foto } from "./foto";
import { Ayuda, Preguntas, Reviews, Testimonios } from "./piezas";

export function Tratamiento({ t: x, idioma }: { t: T; idioma: Idioma }) {
  const t = textos[idioma];
  const c = x[idioma];
  const { src } = fotos[x.foto];
  const mes = new Intl.DateTimeFormat(idioma === "es" ? "es-US" : "en-US", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(negocio.revisado));
  const relacionados = publicados.filter((p) => x.relacionados.includes(p.id));
  return (
    <>
      <section className="caja grid gap-8 pt-6 pb-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16 lg:pb-20">
        <div>
          <nav aria-label={idioma === "es" ? "Ruta" : "Breadcrumb"}>
            <ol className="flex flex-wrap items-center gap-x-2 text-suave">
              <li><Link href={ruta("inicio", idioma)} className="inline-flex min-h-11 items-center hover:underline">{t.nav.inicio}</Link></li><li aria-hidden="true">›</li>
              <li><Link href={ruta("servicios", idioma)} className="inline-flex min-h-11 items-center hover:underline">{t.nav.servicios}</Link></li><li aria-hidden="true">›</li>
              <li aria-current="page">{c.nombre}</li>
            </ol>
          </nav>
          <h1 className="entra mt-4">{c.nombre} {t.en}</h1>
          <p className="mt-5 max-w-[36ch] font-serif text-2xl leading-snug text-bronce">{c.frase}</p>
          <p className="mt-5 text-lg font-medium">{mayuscula(c.precio)}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2"><a href={reservar(x.id)} className="boton oro">{t.reservarCita}</a><a href={whatsapp(idioma, c.nombre)} className="enlace">{t.whatsapp}</a></div>
        </div>
        <div className={`entra relative overflow-hidden rounded-[200px_200px_32px_32px] ${src.height > src.width ? "h-[480px] lg:h-[660px]" : "h-[400px] lg:h-[560px]"}`}><Foto id={x.foto} idioma={idioma} principal sizes="(min-width: 1024px) 560px, 92vw" /></div>
      </section>

      <section className="bg-crema">
        <div className="caja seccion grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div className="grid gap-10">
            <div data-a="sube"><h2>{definiciones[x.id][idioma].p}</h2><p className="mt-4 max-w-[60ch] text-lg">{definiciones[x.id][idioma].r}</p></div>
            <div data-a="sube"><h2>{t.trat.paraQuien}</h2><p className="mt-4 max-w-[60ch] text-lg">{mayuscula(c.paraQuien)}</p></div>
          </div>
          <dl data-a="der" className="self-start rounded-[32px] border border-borde bg-white p-8">
            <div><dt className="text-suave">{t.trat.precio}</dt><dd className="mt-1 text-lg">{mayuscula(c.precio)}</dd></div>
            {c.opciones && <div className="mt-6"><dt className="text-suave">{t.trat.opciones}</dt><dd className="mt-1">{c.opciones.replace(/\.$/, "").split(" · ").map((o) => <span key={o} className="block">{mayuscula(o)}</span>)}</dd></div>}
            <div className="mt-6"><dt className="text-suave">{t.trat.idiomas}</dt><dd className="mt-1">{t.trat.idiomasV}</dd></div>
            <div className="mt-6"><dt className="text-suave">{t.inicio.lugar.direccion}</dt><dd className="mt-1">Campbell Rd, Suite 108, Dallas</dd></div>
            <p className="mt-6 text-sm text-suave">{t.trat.actualizado} <time dateTime={negocio.revisado}>{mes}</time>.</p>
          </dl>
        </div>
      </section>

      <section className="caja seccion grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-a="sube"><h2>{t.trat.cita}</h2><p className="mt-4 max-w-[56ch]">{mayuscula(c.cita)}</p></div>
        <div data-a="sube"><h2>{t.trat.cuidados}</h2><p className="mt-4 max-w-[56ch]">{mayuscula(c.cuidados)}</p><p className="mt-5 max-w-[56ch] text-sm text-suave">{t.trat.nota}</p></div>
      </section>

      {x.id === "faciales" && (
        <section className="caja pb-[clamp(56px,8vw,104px)]">
          <div data-a="sube" className="grid items-center gap-8 rounded-[32px] border border-borde p-5 sm:grid-cols-[220px_1fr] sm:gap-12">
            <div className="relative h-72 overflow-hidden rounded-3xl sm:h-64"><Foto id="alejandra-torrealba" idioma={idioma} sizes="(min-width: 640px) 220px, 90vw" /></div>
            <div className="px-2 pb-3 sm:px-0"><h2>{t.trat.quien}</h2><h3 className="mt-4">Alejandra Torrealba</h3><p className="text-bronce">{t.equipo.cargo}</p><p className="mt-2 max-w-[56ch]">{t.equipo.alejandra}</p></div>
          </div>
        </section>
      )}

      <section className="caja grid gap-10 pb-[clamp(56px,8vw,104px)] lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div data-a="sube"><h2>{t.trat.preguntas}</h2></div>
        <Preguntas items={c.preguntas} />
      </section>

      <section className="caja pb-[clamp(56px,8vw,104px)]"><Testimonios idioma={idioma} tratamiento={x.id} /><Reviews idioma={idioma} /></section>

      <section className="caja grid gap-10 pb-[clamp(56px,8vw,104px)] lg:grid-cols-[1.7fr_1fr] lg:gap-20">
        <div>
          <h2>{t.trat.relacionados}</h2>
          <ul className="mt-6 border-t border-borde">{relacionados.map((r) => <li key={r.id} className="border-b border-borde"><Link href={r.ruta[idioma]} className="flex flex-wrap items-baseline justify-between gap-x-6 py-5 hover:text-bronce"><span className="font-serif text-2xl">{r[idioma].nombre}</span><span className="text-suave">{mayuscula(r[idioma].precio)}</span></Link></li>)}</ul>
        </div>
        <Ayuda idioma={idioma} titulo={t.servicios.duda[0]} texto={t.servicios.duda[1]} nombre={c.nombre} />
      </section>
    </>
  );
}
