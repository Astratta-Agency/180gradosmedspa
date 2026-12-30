import Image from "next/image";
import { fotos } from "@/lib/fotos";
import type { Idioma } from "@/content/tratamientos";

// Llena a su contenedor, que debe tener posición y tamaño.
export function Foto({ id, idioma, sizes, principal = false, tarjeta = false, className = "" }: { id: string; idioma: Idioma; sizes: string; principal?: boolean; tarjeta?: boolean; className?: string }) {
  const f = fotos[id];
  return <Image src={f.src} alt={f.alt[idioma]} fill sizes={sizes} preload={principal} fetchPriority={principal ? "high" : undefined} style={{ objectPosition: (tarjeta && f.posTarjeta) || f.pos }} className={`object-cover ${className}`} />;
}
