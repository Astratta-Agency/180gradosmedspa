// Iconos de línea del pie y de contacto. Siempre van junto a un texto o a un aria-label.
const trazos = {
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.4 6.6h.01" strokeWidth="2.2" /></>,
  TikTok: <path d="M13.5 3v12.5A4.5 4.5 0 1 1 9 11M13.5 3c.4 3.4 2.8 5.7 6.5 6" />,
  Facebook: <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h2z" />,
  lugar: <><path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  telefono: <path d="M5 3h3.5l1.8 4.7-2.3 1.5a12 12 0 0 0 6.8 6.8l1.5-2.3L21 15.5V19a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 5 3z" />,
  chat: <path d="M4 20l1.3-4A8.5 8.5 0 1 1 8.3 19L4 20zM8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" />,
  atras: <path d="M19 12H5M11 6l-6 6 6 6" />,
  adelante: <path d="M5 12h14M13 6l6 6-6 6" />,
  estrella: <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />,
  idioma: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18" /></>,
};

export type NombreIcono = keyof typeof trazos;

export function Icono({ n, className = "size-5" }: { n: NombreIcono; className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`flex-none ${className}`}>{trazos[n]}</svg>;
}
