import type { StaticImageData } from "next/image";
import type { Idioma } from "@/content/tratamientos";
import alejandra from "@/fotos/alejandra-torrealba.webp";
import cabina from "@/fotos/cabina.webp";
import facial from "@/fotos/cuidado-facial.webp";
import letrero from "@/fotos/letrero-recepcion.webp";
import pasillo from "@/fotos/pasillo.webp";
import pedicure from "@/fotos/pedicure-clinico.webp";
import portada from "@/fotos/portada-facial.webp";
import cafe from "@/fotos/rincon-cafe.webp";

type Foto = { src: StaticImageData; alt: Record<Idioma, string>; pos: string };

export const fotos: Record<string, Foto> = {
  "portada-facial": { src: portada, pos: "50% 30%", alt: { es: "Alejandra limpia el rostro de una clienta durante un facial en 180° Med Spa", en: "Alejandra cleanses a client's face during a facial at 180° Med Spa" } },
  "alejandra-torrealba": { src: alejandra, pos: "50% 40%", alt: { es: "Alejandra Torrealba sonríe en su cabina de 180° Med Spa", en: "Alejandra Torrealba smiling in her treatment room at 180° Med Spa" } },
  "letrero-recepcion": { src: letrero, pos: "60% 50%", alt: { es: "Letrero dorado e iluminado de 180° Med Spa en la recepción", en: "Illuminated gold 180° Med Spa sign in the lobby" } },
  "rincon-cafe": { src: cafe, pos: "50% 29%", alt: { es: "Rincón de café del spa con un letrero de luz que dice This is our happy place", en: "The spa's coffee corner with a neon sign that reads This is our happy place" } },
  cabina: { src: cabina, pos: "50% 60%", alt: { es: "Cabina de tratamiento con el logo de 180° Med Spa en la pared", en: "Treatment room with the 180° Med Spa logo on the wall" } },
  pasillo: { src: pasillo, pos: "50% 32%", alt: { es: "Pasillo y sala de espera de 180° Med Spa", en: "Hallway and waiting area at 180° Med Spa" } },
  "pedicure-clinico": { src: pedicure, pos: "60% 35%", alt: { es: "Preparación con guantes y protección antes de atender en 180° Med Spa", en: "Putting on gloves and protective gear before a visit at 180° Med Spa" } },
  "cuidado-facial": { src: facial, pos: "50% 45%", alt: { es: "Clienta relajada durante un facial con Alejandra", en: "Client relaxing during a facial with Alejandra" } },
};
