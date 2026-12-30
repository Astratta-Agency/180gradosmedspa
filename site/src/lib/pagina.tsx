import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inicio } from "@/components/inicio";
import { Marco } from "@/components/marco";
import { Nosotros } from "@/components/nosotros";
import { Contacto, Privacidad, Servicios, Terminos } from "@/components/paginas";
import { ParaIa } from "@/components/para-ia";
import { Tratamiento } from "@/components/tratamiento";
import { negocio } from "@/content/negocio";
import { paginas, publicados } from "@/content/paginas";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";
import { datosNosotros, datosPagina, datosPreguntas, datosTratamiento } from "./datos-google";

type Params = { params: Promise<{ ruta?: string[] }> };

const base = { es: "", en: "/en" };
const simples: Record<string, (p: { idioma: Idioma }) => React.ReactNode> = { inicio: Inicio, servicios: Servicios, nosotros: Nosotros, contacto: Contacto, privacidad: Privacidad, terminos: Terminos, "for-ai": ParaIa };

// Las mismas páginas se generan en español y en inglés a partir de content/paginas.ts.
export function crearPagina(idioma: Idioma) {
  const buscar = async ({ params }: Params) => {
    const partes = (await params).ruta ?? [];
    const url = [base[idioma], ...partes].join("/") || "/";
    return paginas.find((p) => p.ruta[idioma] === url);
  };

  return {
    parametros: () => paginas.map((p) => ({ ruta: p.ruta[idioma].slice(base[idioma].length).split("/").filter(Boolean) })),
    async metadatos(props: Params): Promise<Metadata> {
      const p = await buscar(props);
      if (!p) return {};
      const { titulo, descripcion } = p.seo[idioma];
      return {
        metadataBase: new URL(negocio.url),
        title: titulo,
        description: descripcion,
        alternates: { canonical: p.ruta[idioma], languages: { es: p.ruta.es, en: p.ruta.en, "x-default": p.ruta.es }, types: { "text/plain": "/llms.txt", "text/markdown": "/pricing.md" } },
        openGraph: { title: titulo, description: descripcion, url: p.ruta[idioma], siteName: negocio.nombre, locale: idioma === "es" ? "es_US" : "en_US", alternateLocale: idioma === "es" ? "en_US" : "es_US", type: "website", images: [{ url: "/redes.jpg", width: 1200, height: 630, alt: negocio.nombre }] },
        twitter: { card: "summary_large_image" },
      };
    },
    async Pagina(props: Params) {
      const p = await buscar(props);
      if (!p) notFound();
      const t = publicados.find((x) => x.id === p.id);
      const Simple = simples[p.id];
      return <Marco id={p.id} idioma={idioma} datos={t ? datosTratamiento(t, idioma) : p.id === "nosotros" ? datosNosotros(p, idioma) : p.id === "inicio" ? [datosPreguntas(textos[idioma].inicio.preguntas.items)] : datosPagina(p, idioma)}>{t ? <Tratamiento t={t} idioma={idioma} /> : <Simple idioma={idioma} />}</Marco>;
    },
  };
}
