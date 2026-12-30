import { forAi } from "@/content/for-ai";
import { negocio } from "@/content/negocio";
import { paginas } from "@/content/paginas";
import type { Idioma } from "@/content/tratamientos";

export const dynamic = "force-static";

const bloque = (l: Idioma) =>
  `## ${l === "es" ? "Páginas en español" : "Pages in English"}\n\n${paginas.map((p) => `- [${p.seo[l].titulo}](${negocio.url}${p.ruta[l]}): ${p.seo[l].descripcion}`).join("\n")}`;

export function GET() {
  const texto = [`# ${negocio.nombre}`, `> ${forAi.en.what}`, forAi.es.what, ...forAi.en.card.slice(1).map(([a, b]) => `- ${a}: ${b.replaceAll("<br>", "; ")}`), `- Prices / Precios (Markdown): ${negocio.url}/pricing.md`, `- Updated / Actualizado: ${negocio.revisado}`, bloque("es"), bloque("en")];
  return new Response(texto.join("\n\n").replace(/\n\n- /g, "\n- ") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
