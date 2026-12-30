import type { MetadataRoute } from "next";
import { negocio } from "@/content/negocio";
import { paginas } from "@/content/paginas";

const u = (r: string) => `${negocio.url}${r === "/" ? "" : r}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.flatMap((p) => [p.ruta.es, p.ruta.en].map((r) => ({ url: u(r), lastModified: negocio.revisado, alternates: { languages: { es: u(p.ruta.es), en: u(p.ruta.en), "x-default": u(p.ruta.es) } } })));
}
