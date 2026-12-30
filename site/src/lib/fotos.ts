import type { StaticImageData } from "next/image";
import type { Idioma } from "@/content/tratamientos";
import alejandra from "@/fotos/alejandra-torrealba.webp";
import cabina from "@/fotos/cabina.webp";
import facial from "@/fotos/cuidado-facial.webp";
import letrero from "@/fotos/letrero-recepcion.webp";
import pasillo from "@/fotos/pasillo.webp";
import pedicure from "@/fotos/pedicure-clinico.webp";
import portada from "@/fotos/portada.webp";
import cafe from "@/fotos/rincon-cafe.webp";

type Foto = { src: StaticImageData; alt: Record<Idioma, string>; pos: string };

export const fotos: Record<string, Foto> = {
  portada: { src: portada, pos: "15% 40%", alt: { es: "Alejandra marca la frente de una clienta con un lápiz mientras ella se mira en un espejo, en 180° Med Spa", en: "Alejandra marks a client's forehead with a pencil while she looks in a mirror at 180° Med Spa" } },
  "alejandra-torrealba": { src: alejandra, pos: "50% 40%", alt: { es: "Alejandra Torrealba sonríe en su cabina de 180° Med Spa", en: "Alejandra Torrealba smiling in her treatment room at 180° Med Spa" } },
  "letrero-recepcion": { src: letrero, pos: "60% 50%", alt: { es: "Letrero dorado e iluminado de 180° Med Spa en la recepción", en: "Illuminated gold 180° Med Spa sign in the lobby" } },
  "rincon-cafe": { src: cafe, pos: "50% 29%", alt: { es: "Rincón de café del spa con un letrero de luz que dice This is our happy place", en: "The spa's coffee corner with a neon sign that reads This is our happy place" } },
  cabina: { src: cabina, pos: "50% 60%", alt: { es: "Cabina de tratamiento con el logo de 180° Med Spa en la pared", en: "Treatment room with the 180° Med Spa logo on the wall" } },
  pasillo: { src: pasillo, pos: "50% 32%", alt: { es: "Pasillo y sala de espera de 180° Med Spa", en: "Hallway and waiting area at 180° Med Spa" } },
  "pedicure-clinico": { src: pedicure, pos: "50% 45%", alt: { es: "Alejandra sonríe mientras cuida el pie de una persona durante un pedicure clínico", en: "Alejandra smiling while caring for a client's foot during a clinical pedicure" } },
  "cuidado-facial": { src: facial, pos: "50% 45%", alt: { es: "Clienta relajada durante un facial con Alejandra", en: "Client relaxing during a facial with Alejandra" } },
};
