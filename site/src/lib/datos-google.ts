import { colaboradora } from "@/content/colaboradora";
import { negocio } from "@/content/negocio";
import type { Idioma, Tratamiento } from "@/content/tratamientos";
import { definiciones } from "@/content/definiciones";
import { fotos } from "@/lib/fotos";
import { mapa } from "@/lib/enlaces";
import { textos } from "@/content/textos";
import { publicados, ruta, type Pagina } from "@/content/paginas";

const idNegocio = `${negocio.url}/#negocio`;

// Sin estrellas propias: Google no las muestra cuando el negocio se califica a sí mismo.
export const datosNegocio = {
  "@type": ["LocalBusiness", "HealthAndBeautyBusiness"],
  "@id": idNegocio,
  name: negocio.nombre,
  legalName: negocio.nombreLegal,
  url: negocio.url,
  image: `${negocio.url}/redes.jpg`,
  logo: `${negocio.url}/icon.png`,
  telephone: negocio.telefonoE164,
  address: { "@type": "PostalAddress", streetAddress: negocio.calle, addressLocality: negocio.ciudad, addressRegion: negocio.estado, postalCode: negocio.cp, addressCountry: "US" },
  foundingDate: "2023-07",
  founder: { "@type": "Person", name: "Alejandra Torrealba" },
  hasMap: mapa,
  areaServed: { "@type": "City", name: "Dallas" },
  currenciesAccepted: "USD",
  knowsLanguage: ["es", "en"],
  openingHoursSpecification: negocio.horario.map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.dias, opens: h.abre, closes: h.cierra })),
  sameAs: negocio.redes,
};

const u = (r: string) => `${negocio.url}${r === "/" ? "" : r}`;
const migas = (pasos: string[][]) => ({ "@type": "BreadcrumbList", itemListElement: pasos.map(([name, r], i) => ({ "@type": "ListItem", position: i + 1, name, item: u(r) })) });

export const datosPreguntas = (items: { p: string; r: string }[]) => ({ "@type": "FAQPage", mainEntity: items.map((x) => ({ "@type": "Question", name: x.p, acceptedAnswer: { "@type": "Answer", text: x.r } })) });

// El precio "desde" es el menor que se muestra en la página.
const desde = (texto: string) => Math.min(...[...texto.matchAll(/\$(\d+)/g)].map((m) => Number(m[1])));

const foto = (id: string) => `${negocio.url}${fotos[id].src.src}`;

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
    { "@type": "Service", "@id": `${u(t.ruta[idioma])}#servicio`, name: t[idioma].nombre, serviceType: t[idioma].nombre, image: foto(t.foto), description: definiciones[t.id][idioma].r, url: u(t.ruta[idioma]), areaServed: "Dallas, TX", provider: { "@id": idNegocio }, offers: { "@type": "Offer", description: t[idioma].precio, url: u(t.ruta[idioma]), priceSpecification: { "@type": "PriceSpecification", minPrice: desde(t[idioma].precio), priceCurrency: "USD" } } },
    { "@type": "WebPage", "@id": u(t.ruta[idioma]), url: u(t.ruta[idioma]), name: t[idioma].seo.titulo, inLanguage: idioma, dateModified: negocio.revisado, about: { "@id": idNegocio } },
    datosPreguntas(t[idioma].preguntas),
    migas(pasos),
  ];
};

// Ruta de navegación para las páginas que no son de tratamiento. Servicios suma la lista de tratamientos.
export const datosPagina = (p: Pagina, idioma: Idioma) => {
  const { nav, pie } = textos[idioma];
  const nombres: Record<string, string> = { servicios: nav.servicios, contacto: nav.contacto, privacidad: pie.privacidad, terminos: pie.terminos, "for-ai": pie.ia };
  return [
    migas([[nav.inicio, ruta("inicio", idioma)], [nombres[p.id], p.ruta[idioma]]]),
    ...(p.id === "servicios" ? [{ "@type": "ItemList", itemListElement: publicados.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t[idioma].nombre, url: u(t.ruta[idioma]) })) }] : []),
  ];
};

export const aJson = (grafo: unknown[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": grafo }).replace(/</g, "\\u003c");
