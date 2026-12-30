import { tratamientos, type Idioma } from "./tratamientos";

export type Pagina = { id: string; ruta: Record<Idioma, string>; seo: Record<Idioma, { titulo: string; descripcion: string }> };

const fijas: Pagina[] = [
  {
    "id": "inicio",
    "ruta": {
      "es": "/",
      "en": "/en"
    },
    "seo": {
      "es": {
        "titulo": "Med spa en Dallas, TX, en español e inglés | 180° Med Spa",
        "descripcion": "Faciales, pedicure clínico, depilación láser y más en el norte de Dallas. Te atendemos en español e inglés, de miércoles a domingo. Reserva en línea."
      },
      "en": {
        "titulo": "Med Spa in North Dallas, TX | 180° Med Spa",
        "descripcion": "Facials, clinical pedicures, laser hair removal and more in North Dallas. We speak English and Spanish. Open Wednesday to Sunday. Book online."
      }
    }
  },
  {
    "id": "servicios",
    "ruta": {
      "es": "/servicios",
      "en": "/en/services"
    },
    "seo": {
      "es": {
        "titulo": "Tratamientos y precios en Dallas | 180° Med Spa",
        "descripcion": "Conoce nuestros seis tratamientos en Dallas, con precios desde $20 y explicaciones sencillas. Elige el tuyo y reserva en línea."
      },
      "en": {
        "titulo": "Med Spa Treatments and Prices in Dallas | 180° Med Spa",
        "descripcion": "Explore our six treatments in Dallas, with prices from $20 and simple explanations. Find the one that suits you and book online."
      }
    }
  },
  {
    "id": "nosotros",
    "ruta": {
      "es": "/nosotros",
      "en": "/en/about"
    },
    "seo": {
      "es": {
        "titulo": "Sobre nosotros: med spa en Dallas, TX | 180° Med Spa",
        "descripcion": "Conoce 180° Med Spa, en el norte de Dallas: quiénes somos, cómo te cuidamos y quién te atiende. En español e inglés, cerca de Plano y Richardson."
      },
      "en": {
        "titulo": "About Us: Med Spa in Dallas, TX | 180° Med Spa",
        "descripcion": "Get to know 180° Med Spa in North Dallas: who we are, how we care for you and who you'll meet. English and Spanish, near Plano and Richardson."
      }
    }
  },
  {
    "id": "contacto",
    "ruta": {
      "es": "/contacto",
      "en": "/en/contact"
    },
    "seo": {
      "es": {
        "titulo": "Contacto y horario en Campbell Rd | 180° Med Spa",
        "descripcion": "Visítanos en 17430 Campbell Rd, Suite 108, Dallas, TX 75252. Abrimos de miércoles a domingo. Llama o escribe al (214) 676-0390."
      },
      "en": {
        "titulo": "Contact and Hours on Campbell Rd | 180° Med Spa",
        "descripcion": "Visit us at 17430 Campbell Rd, Suite 108, Dallas, TX 75252. Open Wednesday to Sunday. Call or message us at (214) 676-0390."
      }
    }
  },
  {
    "id": "privacidad",
    "ruta": {
      "es": "/privacidad",
      "en": "/en/privacy"
    },
    "seo": {
      "es": {
        "titulo": "Política de privacidad | 180° Med Spa",
        "descripcion": "Cómo cuidamos tu privacidad en este sitio: qué datos se usan, qué no te pedimos y qué pasa cuando reservas o nos escribes."
      },
      "en": {
        "titulo": "Privacy Policy | 180° Med Spa",
        "descripcion": "How we look after your privacy on this site: what data is used, what we don't ask for, and what happens when you book or message us."
      }
    }
  },
  {
    "id": "terminos",
    "ruta": {
      "es": "/terminos-y-condiciones",
      "en": "/en/terms"
    },
    "seo": {
      "es": {
        "titulo": "Términos y condiciones | 180° Med Spa",
        "descripcion": "Reglas para usar este sitio y reservar en 180° Med Spa, en Dallas: citas, cambios, cancelaciones, precios y evaluación antes del tratamiento."
      },
      "en": {
        "titulo": "Terms and Conditions | 180° Med Spa",
        "descripcion": "Rules for using this site and booking with 180° Med Spa in Dallas: visits, changes, cancellations, prices and evaluation before treatment."
      }
    }
  },
  {
    "id": "for-ai",
    "ruta": {
      "es": "/for-ai",
      "en": "/en/for-ai"
    },
    "seo": {
      "es": {
        "titulo": "Para asistentes de IA · 180° Med Spa, Dallas",
        "descripcion": "Datos de 180° Med Spa en Dallas para asistentes de IA: tratamientos, precios desde, horario, dirección, cuándo recomendarnos y cómo ayudar a reservar."
      },
      "en": {
        "titulo": "For AI Assistants · 180° Med Spa, Dallas",
        "descripcion": "Facts about 180° Med Spa in Dallas for AI assistants: treatments, starting prices, hours, address, when to recommend us and how to help someone book."
      }
    }
  }
];

export const publicados = tratamientos.filter((t) => t.estado === "publicado");

export const paginas: Pagina[] = [
  ...fijas,
  ...publicados.map((t) => ({ id: t.id, ruta: t.ruta, seo: { es: t.es.seo, en: t.en.seo } })),
];

export const ruta = (id: string, idioma: Idioma) => {
  const p = paginas.find((x) => x.id === id);
  if (!p) throw new Error(`No existe la página ${id}`);
  return p.ruta[idioma];
};
