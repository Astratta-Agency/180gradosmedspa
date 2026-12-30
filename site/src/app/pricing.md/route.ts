import { negocio } from "@/content/negocio";
import { publicados } from "@/content/paginas";
import type { Idioma } from "@/content/tratamientos";
import { mayuscula, reservar } from "@/lib/enlaces";

export const dynamic = "force-static";

const lista = (l: Idioma) => publicados.map((x) => {
  const opciones = x[l].opciones?.replace(/\.$/, "").split(" · ").map((o) => `  - ${mayuscula(o)}`).join("\n");
  return `### ${x[l].nombre}\n\n- ${l === "es" ? "Precio" : "Price"}: ${x[l].precio}\n${opciones ? `- ${l === "es" ? "Opciones" : "Options"}:\n${opciones}\n` : ""}- ${l === "es" ? "Detalles" : "Details"}: ${negocio.url}${x.ruta[l]}\n- ${l === "es" ? "Reservar" : "Book"}: ${reservar(x.id)}`;
}).join("\n\n");

// Precios en texto simple para agentes de IA. Salen del mismo contenido que ve la gente.
export function GET() {
  const texto = `# Pricing / Precios: ${negocio.nombre}, Dallas, TX

Last updated / Actualizado: ${negocio.revisado}

## English

Starting prices in US dollars. The final price depends on the service and is confirmed before the visit begins. Full menu: ${negocio.reservas.general}

${lista("en")}

## Español

Precios iniciales en dólares. El precio final depende del servicio y se confirma antes de comenzar. Menú completo: ${negocio.reservas.general}

${lista("es")}
`;
  return new Response(texto, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
