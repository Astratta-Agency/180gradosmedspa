import type { Idioma } from "./tratamientos";

// Solo textos reales. Sin permiso firmado, el testimonio no se muestra.
export type Testimonio = { nombre: string; tratamiento: string; texto: string; idioma: Idioma; permisoFirmado: boolean; fecha: string };

const todos: Testimonio[] = [];

export const testimonios = todos.filter((t) => t.permisoFirmado);
