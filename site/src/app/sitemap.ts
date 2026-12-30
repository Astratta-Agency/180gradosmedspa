import type { MetadataRoute } from "next";
import { negocio } from "@/content/negocio";
import { paginas, publicados } from "@/content/paginas";
import { fotos } from "@/lib/fotos";

const u = (r: string) => `${negocio.url}${r === "/" ? "" : r}`;

// Se genera solo desde content/paginas.ts: cada página sale en español e inglés, con hreflang y su foto principal.
const principal: Record<string, string> = { inicio: "portada", nosotros: "alejandra-torrealba", ...Object.fromEntries(publicados.map((t) => [t.id, t.foto])) };

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.flatMap((p) => {
    const foto = fotos[principal[p.id]];
    const comun = {
      lastModified: negocio.revisado,
      alternates: { languages: { es: u(p.ruta.es), en: u(p.ruta.en), "x-default": u(p.ruta.es) } },
      ...(foto ? { images: [u(foto.src.src)] } : {}),
    };
    return [p.ruta.es, p.ruta.en].map((r) => ({ url: u(r), ...comun }));
  });
}
