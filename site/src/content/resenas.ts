import type { Idioma } from "./tratamientos";

// Reseñas públicas de Google, copiadas tal como se escribieron el 30 de diciembre de 2026.
// "[…]" marca un corte. Nunca se corrige, traduce ni inventa el texto. Para quitar una, se borra su línea.
export type Resena = { nombre: string; estrellas: number; fecha: string; idioma: Idioma; texto: string };

export const resenas: Resena[] = [
  { nombre: "Maria Govea", estrellas: 5, fecha: "2024-08", idioma: "es", texto: "Excelente atención! Quedé satisfecha con el servicio recibido, recomendado al 100% Todo limpio, ordenado, pero sobre todo excelente atención y trato!" },
  { nombre: "Annielys Tovar", estrellas: 5, fecha: "2024-03", idioma: "es", texto: "Complacida desde el dia 1 que llegue. Un lugar super completo para hacerte todo lo que necesitas, sin contar lo hermosooooo que es el spa y la atencion de Alejandra ni se diga, un amor😍" },
  { nombre: "Mayra Jimenez", estrellas: 5, fecha: "2026-07", idioma: "es", texto: "Excelente servicio muy profesional y todo muy limpio estoy muy contenta con mis resultados" },
  { nombre: "Maviael Ferrer", estrellas: 5, fecha: "2026-09", idioma: "es", texto: "Me encantó la atención y como me explico y lo que hizo por mis pies Alejandra Torrealba. 100 % recomendable" },
  { nombre: "Hisbelis Vargas", estrellas: 5, fecha: "2026-05", idioma: "en", texto: "Alejandra is absolutely amazing — you can tell right away that she truly knows what she’s doing. […] She took her time, explained everything, and made sure I was at ease the whole time." },
  { nombre: "Elssy Figarella", estrellas: 5, fecha: "2024-07", idioma: "en", texto: "Alejandra’s quality of the manicure and pedicure is outstanding. She takes her time to ensure every detail is perfect. My nails look awesome, and the experience was worth every penny. […]" },
  { nombre: "Jesus Garcia", estrellas: 5, fecha: "2026-10", idioma: "en", texto: "It was 10/10 I loved the experience! […] The tech is very knowledgeable and takes the time to explain everything. I highly recommend" },
  { nombre: "amelia alvarez", estrellas: 5, fecha: "2026-08", idioma: "en", texto: "She is amazing at what she does! Very professional, caring, and truly dedicated to her work. I’ve always been happy with her services. Highly recommended her 💞" },
];
