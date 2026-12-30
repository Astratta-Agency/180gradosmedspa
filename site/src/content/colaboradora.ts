import type { StaticImageData } from "next/image";
import foto from "@/fotos/kenamii-larez.webp";
import type { Idioma } from "./tratamientos";

type Colaboradora = { nombre: string; foto: StaticImageData; textos: Record<Idioma, { cargo: string; bio: string; alt: string }> };

// Único lugar donde aparece Kenamii. Si deja el spa, cambia todo el bloque por: = null;
// Con eso salen su tarjeta en Nosotros y sus datos para Google, sin tocar nada más.
export const colaboradora: Colaboradora | null = {
  nombre: "Kenamii Larez",
  foto,
  textos: {
    es: { cargo: "Esteticista licenciada y técnica en láser", bio: "Kenamii recibe a cada persona con calma y atención a los detalles. Su meta es que te sientas a gusto desde el primer minuto.", alt: "Retrato de Kenamii Larez, esteticista en 180° Med Spa" },
    en: { cargo: "Licensed Esthetician and Laser Technician", bio: "Kenamii welcomes everyone with calm and an eye for detail. The goal: that you feel at ease from the first minute.", alt: "Portrait of Kenamii Larez, esthetician at 180° Med Spa" },
  },
};
