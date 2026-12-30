import { colaboradora } from "@/content/colaboradora";
import { negocio } from "@/content/negocio";
import type { Idioma, Tratamiento } from "@/content/tratamientos";
import { textos } from "@/content/textos";
import { ruta, type Pagina } from "@/content/paginas";

const idNegocio = `${negocio.url}/#negocio`;

// Sin estrellas propias: Google no las muestra cuando el negocio se califica a sí mismo.
export const datosNegocio = {
  "@type": "HealthAndBeautyBusiness",
  "@id": idNegocio,
  name: negocio.nombre,
  url: negocio.url,
  image: `${negocio.url}/redes.jpg`,
  telephone: negocio.telefonoE164,
  address: { "@type": "PostalAddress", streetAddress: negocio.calle, addressLocality: negocio.ciudad, addressRegion: negocio.estado, postalCode: negocio.cp, addressCountry: "US" },
  foundingDate: "2023-07",
  knowsLanguage: ["es", "en"],
  openingHoursSpecification: negocio.horario.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.dias, opens: h.abre, closes: h.cierra })),
  sameAs: negocio.redes,
};

const u = (r: string) => `${negocio.url}${r === "/" ? "" : r}`;
const migas = (pasos: string[][]) => ({ "@type": "BreadcrumbList", itemListElement: pasos.map(([name, r], i) => ({ "@type": "ListItem", position: i + 1, name, item: u(r) })) });

const persona = (name: string, jobTitle: string) => ({ "@type": "Person", name, jobTitle, worksFor: { "@id": idNegocio } });

export const datosNosotros = (p: Pagina, idioma: Idioma) => {
  const t = textos[idioma];
  const url = u(p.ruta[idioma]);
  return [
    { "@type": "AboutPage", "@id": url, url, name: p.seo[idioma].titulo, description: p.seo[idioma].descripcion, inLanguage: idioma, about: { "@id": idNegocio } },
    persona("Alejandra Torrealba", t.equipo.cargo),
    ...(colaboradora ? [persona(colaboradora.nombre, colaboradora.textos[idioma].cargo)] : []),
    migas([[t.nav.inicio, ruta("inicio", idioma)], [t.nav.nosotros, p.ruta[idioma]]]),
  ];
};

export const datosTratamiento = (t: Tratamiento, idioma: Idioma) => {
  const pasos = [
    [textos[idioma].nav.inicio, ruta("inicio", idioma)],
    [textos[idioma].nav.servicios, ruta("servicios", idioma)],
    [t[idioma].nombre, t.ruta[idioma]],
  ];
  return [
    { "@type": "Service", name: t[idioma].nombre, description: t[idioma].queEs, url: u(t.ruta[idioma]), areaServed: "Dallas, TX", provider: { "@id": idNegocio } },
    migas(pasos),
  ];
};

export const aJson = (grafo: unknown[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replace(/</g, "\\u003c");
