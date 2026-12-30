// Generado a partir de blueprints/180-grados-med-spa-blueprint.md, secciones 8, 9 y 12.
export type Idioma = "es" | "en";
export type TextoTratamiento = { nombre: string; precio: string; frase: string; queEs: string; paraQuien: string; cita: string; cuidados: string; opciones?: string; preguntas: { p: string; r: string }[]; seo: { titulo: string; descripcion: string } };
export type Tratamiento = { id: string; estado: "publicado" | "borrador"; ruta: Record<Idioma, string>; foto: string; relacionados: string[]; es: TextoTratamiento; en: TextoTratamiento };
export const tratamientos: Tratamiento[] = [
  {
    "id": "pedicure-clinico",
    "estado": "publicado",
    "ruta": {
      "es": "/pedicure-clinico",
      "en": "/en/clinical-pedicure"
    },
    "foto": "pedicure-clinico",
    "relacionados": [
      "faciales"
    ],
    "es": {
      "nombre": "Pedicure clínico",
      "precio": "desde $50 la consulta y $90 el servicio",
      "frase": "Tus pies te llevan a todas partes. Consiéntelos.",
      "preguntas": [
        {
          "p": "¿Es igual a un pedicure tradicional?",
          "r": "No. Aquí nos enfocamos en el cuidado de tus pies, más que en el esmalte."
        },
        {
          "p": "¿Duele?",
          "r": "Buscamos que estés a gusto. Si algo te incomoda, dinos y paramos."
        },
        {
          "p": "¿Y si tengo diabetes o una herida?",
          "r": "Escríbenos antes de reservar. Puede que primero debas ver a tu médico o podólogo."
        },
        {
          "p": "¿Cuánto cuesta?",
          "r": "La consulta va desde $50 y el servicio desde $90. Te confirmamos el total antes de empezar."
        },
        {
          "p": "¿Cada cuánto debo venir?",
          "r": "Depende de tus pies y tu rutina. Lo vemos juntos en tu cita."
        }
      ],
      "queEs": "un cuidado dedicado a uñas, piel y talones, hecho con calma.",
      "paraQuien": "para ti si tienes callosidades, talones secos o uñas gruesas, o si quieres mantener tus pies cómodos y bien cuidados.",
      "cita": "revisamos cómo están tus pies, te contamos qué recomendamos y hacemos el cuidado. Te vas con consejos para casa.",
      "cuidados": "cuéntanos de cualquier condición de salud o herida. Usa calzado cómodo.",
      "seo": {
        "titulo": "Pedicure clínico en Dallas, TX | 180° Med Spa",
        "descripcion": "Cuidado para callosidades, talones secos y uñas gruesas en Dallas. Consulta desde $50 y servicio desde $90. Te atendemos en español. Reserva en línea."
      }
    },
    "en": {
      "nombre": "Clinical pedicure",
      "precio": "consultation from $50, service from $90",
      "frase": "Your feet take you everywhere. Treat them well.",
      "preguntas": [
        {
          "p": "Is it like a regular pedicure?",
          "r": "Not quite. We focus on caring for your feet more than on polish."
        },
        {
          "p": "Does it hurt?",
          "r": "We want you to be comfortable. If something bothers you, tell us and we'll stop."
        },
        {
          "p": "What if I have diabetes or a wound?",
          "r": "Message us before booking. You may need to see your doctor or podiatrist first."
        },
        {
          "p": "How much is it?",
          "r": "Consultations start at $50 and the service at $90. We confirm the total before we begin."
        },
        {
          "p": "How often should I come?",
          "r": "It depends on your feet and routine. We'll figure it out together."
        }
      ],
      "queEs": "unhurried care for your nails, skin and heels.",
      "paraQuien": "you, if you have calluses, dry heels or thick nails, or just want to keep your feet comfortable.",
      "cita": "we look at your feet, share what we recommend and get to work. You'll leave with tips for home.",
      "cuidados": "tell us about any health condition or open wound. Wear comfortable shoes.",
      "seo": {
        "titulo": "Clinical Pedicure in Dallas, TX | 180° Med Spa",
        "descripcion": "Care for calluses, dry heels and thick nails in North Dallas. Consultations from $50, service from $90. English and Spanish. Book online."
      }
    }
  },
  {
    "id": "faciales",
    "estado": "publicado",
    "ruta": {
      "es": "/faciales",
      "en": "/en/facials"
    },
    "foto": "facial-alta-frecuencia",
    "relacionados": [
      "toxina-botulinica",
      "depilacion-laser"
    ],
    "es": {
      "nombre": "Faciales",
      "precio": "desde $100",
      "frase": "Una pausa para ti y para tu piel.",
      "preguntas": [
        {
          "p": "Es mi primer facial. ¿Cuál elijo?",
          "r": "El básico es un buen comienzo. Si dudas, escríbenos."
        },
        {
          "p": "¿Puedo ir si mi piel es sensible?",
          "r": "Cuéntanos antes y revisamos qué le conviene."
        },
        {
          "p": "¿Cada cuánto me lo hago?",
          "r": "Depende de tu piel y tus metas. Te sugerimos un ritmo realista."
        },
        {
          "p": "¿Puedo maquillarme después?",
          "r": "Es mejor darle un descanso a tu piel. Te decimos cuánto esperar."
        }
      ],
      "queEs": "un cuidado que limpia, hidrata y consiente tu rostro según lo que necesite ese día.",
      "paraQuien": "para todo el que quiera cuidar su piel, incluso si es su primer facial.",
      "opciones": "básico $100 · limpieza profunda de poros $145 · premium $180.",
      "cita": "miramos tu piel, elegimos el facial contigo y te relajas. Al final te damos una rutina sencilla.",
      "cuidados": "cuéntanos si tienes alergias o usas retinol. Después, protector solar siempre.",
      "seo": {
        "titulo": "Faciales en Dallas, TX, desde $100 | 180° Med Spa",
        "descripcion": "Facial básico, limpieza profunda de poros o premium en el norte de Dallas, desde $100. Elegimos contigo según tu piel. Reserva en línea."
      }
    },
    "en": {
      "nombre": "Facials",
      "precio": "from $100",
      "frase": "A pause for you and your skin.",
      "preguntas": [
        {
          "p": "It's my first facial. Which one?",
          "r": "The basic is a great start. If you're unsure, message us."
        },
        {
          "p": "Can I come with sensitive skin?",
          "r": "Tell us beforehand and we'll see what suits it."
        },
        {
          "p": "How often should I get one?",
          "r": "It depends on your skin and goals. We'll suggest a realistic rhythm."
        },
        {
          "p": "Can I wear makeup afterwards?",
          "r": "It's best to give your skin a break. We'll tell you how long."
        }
      ],
      "queEs": "care that cleanses, hydrates and pampers your face based on what it needs that day.",
      "paraQuien": "anyone who wants to care for their skin, first-timers included.",
      "opciones": "basic $100 · deep pore cleansing $145 · premium $180.",
      "cita": "we look at your skin, choose the facial together and you relax. You'll leave with a simple routine.",
      "cuidados": "tell us about allergies or retinol. Afterwards, always wear sunscreen.",
      "seo": {
        "titulo": "Facials in Dallas, TX, from $100 | 180° Med Spa",
        "descripcion": "Basic, deep pore cleansing or premium facials in North Dallas, from $100. We help you choose based on your skin. Book online."
      }
    }
  },
  {
    "id": "depilacion-laser",
    "estado": "publicado",
    "ruta": {
      "es": "/depilacion-laser",
      "en": "/en/laser-hair-removal"
    },
    "foto": "laser",
    "relacionados": [
      "faciales"
    ],
    "es": {
      "nombre": "Depilación láser",
      "precio": "desde $20 por zona",
      "frase": "Menos rastrillo, más tiempo para ti.",
      "preguntas": [
        {
          "p": "¿Cuántas sesiones necesito?",
          "r": "Normalmente son varias, porque el vello crece por etapas."
        },
        {
          "p": "¿Duele?",
          "r": "Muchas personas sienten calor o pequeños pellizcos. Vamos a tu ritmo."
        },
        {
          "p": "¿Funciona en todos los tonos de piel?",
          "r": "Depende de tu piel, tu vello y el equipo. Lo revisamos antes."
        },
        {
          "p": "¿El vello desaparece por completo?",
          "r": "El objetivo es reducirlo. Algunas personas necesitan mantenimiento."
        }
      ],
      "queEs": "sesiones de láser que reducen poco a poco el crecimiento del vello.",
      "paraQuien": "para ti si quieres afeitarte menos. Revisamos tu piel y tu vello para ver si es buena opción.",
      "cita": "conversamos sobre tu piel, preparamos la zona y hacemos la sesión con protección para los ojos.",
      "cuidados": "evita el sol y no te depiles con cera antes. Te enviamos las indicaciones completas.",
      "seo": {
        "titulo": "Depilación láser en Dallas, TX | 180° Med Spa",
        "descripcion": "Reduce el vello poco a poco con sesiones de láser en Dallas, desde $20 por zona. Revisamos tu piel antes de empezar. Reserva en línea."
      }
    },
    "en": {
      "nombre": "Laser hair removal",
      "precio": "from $20 per area",
      "frase": "Less shaving, more time for you.",
      "preguntas": [
        {
          "p": "How many sessions will I need?",
          "r": "Usually several, because hair grows in stages."
        },
        {
          "p": "Does it hurt?",
          "r": "Many people feel heat or small pinches. We go at your pace."
        },
        {
          "p": "Does it work on every skin tone?",
          "r": "It depends on your skin, your hair and the device. We check first."
        },
        {
          "p": "Will all the hair go away?",
          "r": "The goal is to reduce it. Some people need maintenance."
        }
      ],
      "queEs": "laser sessions that gradually reduce hair growth.",
      "paraQuien": "you, if you want to shave less. We check your skin and hair to see if it's a good fit.",
      "cita": "we talk about your skin, prepare the area and do the session with eye protection.",
      "cuidados": "avoid the sun and don't wax beforehand. We'll send you full instructions.",
      "seo": {
        "titulo": "Laser Hair Removal in Dallas, TX | 180° Med Spa",
        "descripcion": "Gradually reduce hair with laser sessions in Dallas, from $20 per area. We check your skin before we start. English and Spanish. Book online."
      }
    }
  },
  {
    "id": "toxina-botulinica",
    "estado": "publicado",
    "ruta": {
      "es": "/toxina-botulinica",
      "en": "/en/wrinkle-relaxers"
    },
    "foto": "consulta-toxina",
    "relacionados": [
      "rellenos-faciales",
      "faciales"
    ],
    "es": {
      "nombre": "Toxina botulínica",
      "precio": "desde $10 por unidad",
      "frase": "Tu expresión, más descansada. Sigues siendo tú.",
      "preguntas": [
        {
          "p": "¿Qué es el examen de buena fe (Good Faith Exam)?",
          "r": "Es la evaluación médica que necesitas antes de cualquier inyectable. La hace un Nurse Practitioner (enfermero o enfermera de práctica avanzada). Revisa tu piel, tu historial médico y tus objetivos para saber si el tratamiento es adecuado para ti y preparar un plan a tu medida."
        },
        {
          "p": "¿La evaluación médica está incluida?",
          "r": "No. Cuesta $35 y se cobra aparte del tratamiento."
        },
        {
          "p": "¿Es lo mismo que Botox?",
          "r": "Botox es una marca de toxina botulínica. Pregúntanos qué marca usamos y te la explicamos en tu cita."
        },
        {
          "p": "¿Me voy a ver sin expresión?",
          "r": "Conversamos sobre cuánto movimiento quieres conservar y armamos el plan contigo."
        },
        {
          "p": "¿Cuándo se nota?",
          "r": "Suele empezar a verse en unos días. En cada persona es distinto."
        },
        {
          "p": "¿Cuánto dura?",
          "r": "El efecto es temporal, normalmente de unos meses."
        },
        {
          "p": "¿Cuántas unidades necesito?",
          "r": "Depende de la zona y de tus músculos. Te damos el total antes de empezar."
        }
      ],
      "queEs": "inyecciones que relajan de forma temporal ciertos músculos y suavizan las líneas de expresión.",
      "paraQuien": "para ti si quieres suavizar frente, entrecejo o contorno de ojos y conservar tus gestos.",
      "opciones": "unidad desde $10 · evaluación médica $35, se cobra aparte.",
      "cita": "primero va el examen de buena fe, una evaluación médica con un Nurse Practitioner que cuesta $35. Si es para ti, definimos zonas y cantidad antes de aplicar.",
      "cuidados": "cuéntanos qué medicinas tomas y si estás en embarazo o lactancia. Te damos por escrito los cuidados y posibles efectos.",
      "seo": {
        "titulo": "Toxina botulínica en Dallas, TX | 180° Med Spa",
        "descripcion": "Suaviza las líneas de expresión y sigue siendo tú. Desde $10 por unidad, con evaluación médica previa. En español e inglés, en el norte de Dallas."
      }
    },
    "en": {
      "nombre": "Wrinkle relaxers",
      "precio": "from $10 per unit",
      "frase": "A more rested look. Still you.",
      "preguntas": [
        {
          "p": "What is a Good Faith Exam?",
          "r": "It's the medical evaluation you need before any injectable. A Nurse Practitioner looks at your skin, medical history and goals to see whether the treatment is right for you and to prepare a plan that fits your needs."
        },
        {
          "p": "Is the medical evaluation included?",
          "r": "No. It costs $35 and is charged separately from the treatment."
        },
        {
          "p": "Is this the same as Botox?",
          "r": "Botox is one brand of botulinum toxin. Ask us which brand we use and we'll walk you through it at your visit."
        },
        {
          "p": "Will I look frozen?",
          "r": "We talk about how much movement you want to keep and plan around that."
        },
        {
          "p": "When will I notice it?",
          "r": "Usually within days, though everyone is different."
        },
        {
          "p": "How long does it last?",
          "r": "It's temporary, typically a few months."
        },
        {
          "p": "How many units will I need?",
          "r": "It depends on the area and your muscles. You'll know the total before we start."
        }
      ],
      "queEs": "injections that temporarily relax certain muscles and soften expression lines.",
      "paraQuien": "you, if you'd like to soften your forehead, frown lines or crow's feet and keep your expressions.",
      "opciones": "units from $10 · medical evaluation $35, charged separately.",
      "cita": "first comes a Good Faith Exam, a medical evaluation with a Nurse Practitioner, for $35. If it's right for you, we agree on areas and amount before treating.",
      "cuidados": "tell us about your medications and if you're pregnant or nursing. You'll get written aftercare and possible side effects.",
      "seo": {
        "titulo": "Wrinkle Relaxers in Dallas, TX | 180° Med Spa",
        "descripcion": "Soften expression lines and still look like you. From $10 per unit, with a medical evaluation first. In English and Spanish, in North Dallas."
      }
    }
  },
  {
    "id": "rellenos-faciales",
    "estado": "publicado",
    "ruta": {
      "es": "/rellenos-faciales",
      "en": "/en/dermal-fillers"
    },
    "foto": "consulta-rellenos",
    "relacionados": [
      "toxina-botulinica",
      "faciales"
    ],
    "es": {
      "nombre": "Rellenos faciales",
      "precio": "desde $350",
      "frase": "Un toque de armonía, a tu manera.",
      "preguntas": [
        {
          "p": "¿Qué es el examen de buena fe (Good Faith Exam)?",
          "r": "Es la evaluación médica que necesitas antes de cualquier inyectable. La hace un Nurse Practitioner (enfermero o enfermera de práctica avanzada). Revisa tu piel, tu historial médico y tus objetivos para saber si el tratamiento es adecuado para ti y preparar un plan a tu medida."
        },
        {
          "p": "¿La evaluación médica está incluida?",
          "r": "No. Cuesta $35 y se cobra aparte del tratamiento."
        },
        {
          "p": "¿Se verá natural?",
          "r": "Partimos de tus rasgos y de lo que te gusta. Podemos ir poco a poco."
        },
        {
          "p": "¿Duele?",
          "r": "Puedes sentir presión o molestia. Te contamos qué opciones hay para tu comodidad."
        },
        {
          "p": "¿Cuánto dura?",
          "r": "Varía según el producto, la zona y tu cuerpo."
        },
        {
          "p": "¿Puedo decidir después de la consulta?",
          "r": "Por supuesto. Tómate tu tiempo."
        }
      ],
      "queEs": "inyecciones que aportan volumen o definición en zonas como labios, mentón o pómulos.",
      "paraQuien": "para ti si buscas un cambio sutil o más definición, con expectativas claras.",
      "opciones": "mentón $350 · pómulos $350 · mandíbula $350 · labios $550 · evaluación médica $35, se cobra aparte.",
      "cita": "empezamos con el examen de buena fe, una evaluación médica con un Nurse Practitioner que cuesta $35. Hablamos de opciones, riesgos y precio, y tú decides con calma.",
      "cuidados": "puede haber inflamación o moretones. Te explicamos los cuidados y las señales por las que debes llamar de inmediato.",
      "seo": {
        "titulo": "Rellenos faciales en Dallas, TX | 180° Med Spa",
        "descripcion": "Rellenos en Dallas: mentón o pómulos desde $350 y labios por $550. Primero va una evaluación médica y tú decides con calma. Reserva en línea."
      }
    },
    "en": {
      "nombre": "Dermal fillers",
      "precio": "from $350",
      "frase": "A touch of balance, your way.",
      "preguntas": [
        {
          "p": "What is a Good Faith Exam?",
          "r": "It's the medical evaluation you need before any injectable. A Nurse Practitioner looks at your skin, medical history and goals to see whether the treatment is right for you and to prepare a plan that fits your needs."
        },
        {
          "p": "Is the medical evaluation included?",
          "r": "No. It costs $35 and is charged separately from the treatment."
        },
        {
          "p": "Will it look natural?",
          "r": "We start with your features and what you like. We can go little by little."
        },
        {
          "p": "Does it hurt?",
          "r": "You may feel pressure or discomfort. We'll go over your comfort options."
        },
        {
          "p": "How long does it last?",
          "r": "It varies with the product, the area and your body."
        },
        {
          "p": "Can I decide after the consultation?",
          "r": "Absolutely. Take your time."
        }
      ],
      "queEs": "injections that add volume or definition to areas such as lips, chin or cheeks.",
      "paraQuien": "you, if you want a subtle change or more definition, with clear expectations.",
      "opciones": "chin $350 · cheeks $350 · jawline $350 · lips $550 · medical evaluation $35, charged separately.",
      "cita": "we begin with a Good Faith Exam, a medical evaluation with a Nurse Practitioner, for $35. We go over options, risks and price, and you take your time deciding.",
      "cuidados": "swelling or bruising can happen. We'll explain aftercare and the signs that mean you should call right away.",
      "seo": {
        "titulo": "Dermal Fillers in Dallas, TX | 180° Med Spa",
        "descripcion": "Dermal fillers in Dallas: chin or cheeks from $350, lips $550. A medical evaluation comes first, and you take your time deciding. Book online."
      }
    }
  },
  {
    "id": "control-de-peso",
    "estado": "publicado",
    "ruta": {
      "es": "/control-de-peso",
      "en": "/en/weight-management"
    },
    "foto": "consulta-peso",
    "relacionados": [
      "faciales"
    ],
    "es": {
      "nombre": "Control de peso",
      "precio": "consulta $50 · desde $125 por semana",
      "frase": "Un paso a la vez, y con compañía.",
      "preguntas": [
        {
          "p": "¿La evaluación médica está incluida?",
          "r": "No. Cuesta $35 y se cobra aparte de la consulta y del programa."
        },
        {
          "p": "¿Todas las personas pueden hacerlo?",
          "r": "No. Por eso primero revisamos tu salud."
        },
        {
          "p": "¿Necesito receta?",
          "r": "Sí, si tu plan incluye medicamento."
        },
        {
          "p": "¿Cuánto peso voy a bajar?",
          "r": "Cada cuerpo es distinto, así que no prometemos un número."
        },
        {
          "p": "¿Qué incluye el precio?",
          "r": "Te lo explicamos completo en la consulta, antes de empezar."
        }
      ],
      "queEs": "un programa con evaluación y seguimiento. Puede incluir medicamento solo si un profesional autorizado lo receta.",
      "paraQuien": "para ti si quieres trabajar en tu bienestar con apoyo y sin juicios. La evaluación define si es adecuado.",
      "opciones": "consulta $50 · evaluación médica $35, se cobra aparte · programa desde $125 por semana.",
      "cita": "hablamos de tu historia, tus medicinas y tus metas, y haces la evaluación médica, que cuesta $35. Si puedes seguir, recibes un plan y fechas de control.",
      "cuidados": "trae la lista de tus medicinas. Te explicamos beneficios, riesgos y efectos posibles.",
      "seo": {
        "titulo": "Control de peso en Dallas, TX | 180° Med Spa",
        "descripcion": "Programa de control de peso con evaluación y seguimiento en Dallas. Consulta de $50 y plan desde $125 por semana. Te atendemos en español."
      }
    },
    "en": {
      "nombre": "Weight management",
      "precio": "consultation $50, from $125 per week",
      "frase": "One step at a time, with company.",
      "preguntas": [
        {
          "p": "Is the medical evaluation included?",
          "r": "No. It costs $35 and is charged separately from the consultation and the program."
        },
        {
          "p": "Can anyone do it?",
          "r": "No. That's why we look at your health first."
        },
        {
          "p": "Do I need a prescription?",
          "r": "Yes, if your plan includes medication."
        },
        {
          "p": "How much weight will I lose?",
          "r": "Every body is different, so we don't promise a number."
        },
        {
          "p": "What does the price include?",
          "r": "We'll go over all of it at your consultation, before you start."
        }
      ],
      "queEs": "a program with evaluation and follow-up. It may include medication only if a licensed professional prescribes it.",
      "paraQuien": "you, if you want support with your wellness, free of judgment. The evaluation decides if it's a fit.",
      "opciones": "consultation $50 · medical evaluation $35, charged separately · program from $125 per week.",
      "cita": "we talk about your history, medications and goals, and you have the medical evaluation, for $35. If you can go ahead, you get a plan and check-in dates.",
      "cuidados": "bring a list of your medications. We'll explain benefits, risks and possible side effects.",
      "seo": {
        "titulo": "Weight Management in Dallas, TX | 180° Med Spa",
        "descripcion": "A weight management program with evaluation and follow-up in Dallas. $50 consultation, plans from $125 per week. English and Spanish."
      }
    }
  }
];
