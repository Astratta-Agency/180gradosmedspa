import type { StaticImageData } from "next/image";
import type { Idioma } from "@/content/tratamientos";
import facialAlta from "@/fotos/facial-alta-frecuencia-dallas.webp";
import laser from "@/fotos/depilacion-laser-dallas.webp";
import consultaPeso from "@/fotos/control-de-peso-consulta-dallas.webp";
import consultaRellenos from "@/fotos/rellenos-faciales-consulta-dallas.webp";
import consultaToxina from "@/fotos/toxina-botulinica-consulta-dallas.webp";
import alejandra from "@/fotos/alejandra-torrealba-esteticista-dallas.webp";
import certificados from "@/fotos/alejandra-torrealba-certificados-med-spa-dallas.webp";
import analisis from "@/fotos/analisis-de-piel-med-spa-dallas.webp";
import cabina from "@/fotos/cabina-med-spa-dallas.webp";
import facial from "@/fotos/facial-med-spa-dallas.webp";
import letrero from "@/fotos/recepcion-180-med-spa-dallas.webp";
import visita from "@/fotos/visita-180-med-spa-dallas.webp";
import pedicure from "@/fotos/pedicure-clinico-dallas.webp";
import portada from "@/fotos/med-spa-dallas-consulta.webp";
import cafe from "@/fotos/rincon-cafe-med-spa-dallas.webp";

type Foto = { src: StaticImageData; alt: Record<Idioma, string>; pos: string; posTarjeta?: string };

export const fotos: Record<string, Foto> = {
  portada: { src: portada, pos: "15% 40%", alt: { es: "Alejandra marca la frente de una clienta con un lápiz mientras ella se mira en un espejo, en 180° Med Spa", en: "Alejandra marks a client's forehead with a pencil while she looks in a mirror at 180° Med Spa" } },
  "alejandra-torrealba": { src: alejandra, pos: "50% 40%", alt: { es: "Alejandra Torrealba sonríe en su cabina de 180° Med Spa", en: "Alejandra Torrealba smiling in her treatment room at 180° Med Spa" } },
  "alejandra-certificados": { src: certificados, pos: "45% 50%", alt: { es: "Alejandra Torrealba sonríe con los brazos abiertos frente a la pared con sus certificados en 180° Med Spa", en: "Alejandra Torrealba smiling with open arms in front of her wall of certificates at 180° Med Spa" } },
  "analisis-piel": { src: analisis, pos: "50% 60%", alt: { es: "Especialista de 180° Med Spa, de espaldas, revisa en una pantalla la foto del rostro de una clienta junto a un equipo de análisis de piel", en: "180° Med Spa specialist, seen from behind, reviewing a photo of a client's face on a screen next to a skin analysis device" } },
  "letrero-recepcion": { src: letrero, pos: "60% 50%", alt: { es: "Letrero dorado e iluminado de 180° Med Spa en la recepción", en: "Illuminated gold 180° Med Spa sign in the lobby" } },
  "rincon-cafe": { src: cafe, pos: "50% 29%", alt: { es: "Rincón de café del spa con un letrero de luz que dice This is our happy place", en: "The spa's coffee corner with a neon sign that reads This is our happy place" } },
  cabina: { src: cabina, pos: "50% 60%", alt: { es: "Cabina de tratamiento con el logo de 180° Med Spa en la pared", en: "Treatment room with the 180° Med Spa logo on the wall" } },
  visita: { src: visita, pos: "50% 42%", alt: { es: "Sala de espera de 180° Med Spa con sofá y sillas negras y el letrero dorado iluminado al fondo", en: "180° Med Spa waiting area with a black sofa and chairs and the illuminated gold sign on the back wall" } },
  "pedicure-clinico": { src: pedicure, pos: "50% 45%", alt: { es: "Alejandra sonríe mientras cuida el pie de una persona durante un pedicure clínico", en: "Alejandra smiling while caring for a client's foot during a clinical pedicure" } },
  "cuidado-facial": { src: facial, pos: "50% 45%", alt: { es: "Clienta relajada durante un facial con Alejandra", en: "Client relaxing during a facial with Alejandra" } },
  "facial-alta-frecuencia": { src: facialAlta, pos: "50% 42%", posTarjeta: "50% 80%", alt: { es: "Esteticista de 180° Med Spa pasa un aparato con punta de vidrio por la mejilla de una clienta durante un facial", en: "Esthetician at 180° Med Spa passing a glass-tipped device over a client's cheek during a facial" } },
  laser: { src: laser, pos: "50% 23%", posTarjeta: "50% 88%", alt: { es: "Especialista de 180° Med Spa usa un equipo láser; ella y la clienta llevan protección en los ojos", en: "180° Med Spa specialist using a laser device; both she and the client wear eye protection" } },
  "consulta-toxina": { src: consultaToxina, pos: "50% 70%", posTarjeta: "50% 38%", alt: { es: "Consulta en 180° Med Spa: una especialista explica los músculos del rostro con un modelo anatómico", en: "Consultation at 180° Med Spa: a specialist explains the facial muscles with an anatomical model" } },
  "consulta-rellenos": { src: consultaRellenos, pos: "70% 50%", alt: { es: "Una especialista señala el pómulo de una clienta con un lápiz mientras ella se mira en un espejo", en: "A specialist points to a client's cheek with a pencil while she looks in a mirror" } },
  "consulta-peso": { src: consultaPeso, pos: "50% 28%", posTarjeta: "50% 20%", alt: { es: "Especialista de 180° Med Spa toma notas mientras conversa con una clienta", en: "180° Med Spa specialist taking notes while talking with a client" } },
};
