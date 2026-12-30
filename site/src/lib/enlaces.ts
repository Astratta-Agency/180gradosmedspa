import { negocio } from "@/content/negocio";
import { textos } from "@/content/textos";
import type { Idioma } from "@/content/tratamientos";

const propios: Record<string, string> = negocio.reservas;

export const reservar = (tratamiento?: string) => (tratamiento && propios[tratamiento]) || negocio.reservas.general;

export const whatsapp = (idioma: Idioma, tratamiento?: string) => {
  const t = textos[idioma];
  const mensaje = tratamiento ? `${t.mensajeDe} ${tratamiento.toLowerCase()}.` : t.mensaje;
  return `${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
};

export const llamar = `tel:${negocio.telefonoE164}`;

export const mapa = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${negocio.nombre}, ${negocio.calle}, ${negocio.ciudad}, ${negocio.estado} ${negocio.cp}`)}`;

export const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
