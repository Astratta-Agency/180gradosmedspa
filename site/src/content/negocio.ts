// Fuente única: pie, contacto, /for-ai, llms.txt y datos para Google leen de aquí.
export const negocio = {
  "nombre": "180° Med Spa",
  // Razón social. "180° Med Spa" es el nombre comercial (DBA).
  "nombreLegal": "180° Beauty Med Spa LLC",
  "url": "https://180gradosmedspa.com",
  "revisado": "2026-12-30",
  "calle": "17430 Campbell Rd, Suite 108",
  "ciudad": "Dallas",
  "estado": "TX",
  "cp": "75252",
  "telefono": "(214) 676-0390",
  "telefonoE164": "+12146760390",
  "horario": [
    {
      "dias": [
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "abre": "10:00",
      "cierra": "19:00"
    },
    {
      "dias": [
        "Saturday"
      ],
      "abre": "10:00",
      "cierra": "18:00"
    },
    {
      "dias": [
        "Sunday"
      ],
      "abre": "11:00",
      "cierra": "16:00"
    }
  ],
  "google": {
    "calificacion": 4.8,
    "resenas": 48,
    "fecha": "2026-12-30",
    "enlace": "https://share.google/8TgNn9ahotmpx98O8"
  },
  "whatsapp": "https://wa.me/12146760390",
  "reservas": {
    "general": "https://180gradosmedspa.glossgenius.com/services",
    "pedicure-clinico": "https://180gradosmedspa.glossgenius.com/services?service_token=1000f-80ed5b05-86d1-45e6-8780-0d86bb447008",
    "evaluacion": "https://180gradosmedspa.glossgenius.com/book?service_token=1000f-f3e09be5-5aba-4c95-bbed-a98bddca5211"
  },
  "redes": [
    "https://www.instagram.com/180gradosmedspa/",
    "https://www.tiktok.com/@180gradosmedspa",
    "https://www.facebook.com/180gradosmedspa"
  ]
} as const;
