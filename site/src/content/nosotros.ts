import type { Idioma } from "./tratamientos";

type Nosotros = {
  h: string; p: string; fotos: string; pausar: string;
  quienes: { h: string; parrafos: string[]; cta: string };
  equipo: { h: string; p: string; datos: string[] };
  cifras: { h: string; anos: string; abiertos: string; casos: string; google: string; fecha: string; leer: string };
  cuidado: { h: string; p: string; puntos: [string, string][] };
  espacio: { h: string; p: string; fotos: [string, string][] };
  trat: { h: string; p: string };
  preguntas: { h: string; items: { p: string; r: string }[] };
  visita: { h: string; p: string };
};

// Solo datos confirmados por el spa. Apertura, experiencia y casos se confirmaron el 30 de diciembre de 2026.
export const nosotros: Record<Idioma, Nosotros> = {
  es: {
    h: "El med spa en Dallas donde primero te escuchamos",
    p: "Somos 180° Med Spa. Cuidamos tu piel, tus pies y tu bienestar en el norte de Dallas, en español e inglés.",
    fotos: "Fotos del spa y de nuestro equipo", pausar: "Pausar las fotos",
    quienes: {
      h: "Salud primero, belleza después",
      parrafos: [
        "Esa frase guía todo lo que hacemos. Antes de hablar de un tratamiento, queremos saber cómo estás, qué te preocupa y qué te gustaría lograr.",
        "En 180° Med Spa reunimos en un solo lugar cuidados estéticos como faciales, depilación láser y pedicure clínico, y tratamientos que empiezan con una evaluación médica, como toxina botulínica, rellenos y control de peso.",
        "Abrimos en Dallas en julio de 2023 y ya hemos atendido más de 100 casos. Al frente está Alejandra Torrealba, dueña y esteticista principal, con más de 23 años de experiencia.",
        "Aquí el cuidado es para ellas, ellos y elles. Ven con dudas, con prisa o con nervios. Te explicamos todo con palabras sencillas y tú decides.",
      ],
      cta: "Ver tratamientos y precios",
    },
    equipo: {
      h: "La persona detrás de 180° Med Spa", p: "Alejandra es esteticista licenciada y dirige el spa con una idea clara: cuidar con calma y sin presión.",
      datos: ["Más de 23 años de experiencia", "Te escucha antes de recomendar", "Te explica cada paso", "Resuelve tus dudas sin prisa"],
    },
    cifras: { h: "180° Med Spa en números", anos: "años de experiencia de Alejandra", abiertos: "abiertos en Dallas desde julio", casos: "casos atendidos", google: "de 5 en Google, con 48 reseñas", fecha: "Calificación y reseñas al 30 de diciembre de 2026.", leer: "Leer las reseñas" },
    cuidado: {
      h: "Así te cuidamos", p: "Cuatro cosas que puedes esperar en cada visita.",
      puntos: [
        ["Un plan para ti", "Partimos de tu piel, tu rutina y lo que quieres lograr. No hay una receta igual para todos."],
        ["Tu salud va primero", "Te preguntamos por tu salud antes de empezar. Toxina, rellenos y control de peso comienzan con una evaluación médica. Antes de un inyectable, la hace un Nurse Practitioner."],
        ["Precios claros", "Sabes las opciones, los cuidados y el precio antes de comenzar. Sin sorpresas."],
        ["En tu idioma", "Te atendemos en español o inglés, con el que te sientas más a gusto."],
      ],
    },
    espacio: { h: "Un espacio para bajar el ritmo", p: "Un lugar tranquilo, con cabina de tratamiento, sala de espera y un rincón de café para ti.", fotos: [["cabina", "Cabina de tratamiento"], ["visita", "Sala de espera"], ["rincon-cafe", "Rincón de café"]] },
    trat: { h: "Lo que hacemos en Dallas", p: "Seis tratamientos, con precios desde y explicaciones sencillas." },
    preguntas: {
      h: "Preguntas sobre el spa",
      items: [
        { p: "¿Dónde está 180° Med Spa?", r: "En 17430 Campbell Rd, Suite 108, Dallas, TX 75252. Estamos en el norte de Dallas, cerca de Plano y Richardson." },
        { p: "¿Qué es un med spa?", r: "Es un lugar que combina cuidados estéticos, como un facial, con tratamientos que piden una evaluación médica, como la toxina o los rellenos." },
        { p: "¿Hablan español?", r: "Sí. Te atendemos en español e inglés, desde el primer mensaje hasta el final de tu cita." },
        { p: "¿Necesito cita?", r: "Sí, atendemos con cita para darte tu tiempo. Resérvala en línea y, si necesitas ayuda, escríbenos por WhatsApp." },
        { p: "¿Qué días abren?", r: "De miércoles a domingo. Los lunes y martes descansamos." },
      ],
    },
    visita: { h: "Encuéntranos en el norte de Dallas", p: "Estamos en Campbell Rd, a pocos minutos de Plano y Richardson." },
  },
  en: {
    h: "The Dallas med spa that listens first",
    p: "We're 180° Med Spa. We care for your skin, your feet and your well-being in North Dallas, in English and Spanish.",
    fotos: "Photos of the spa and our team", pausar: "Pause the photos",
    quienes: {
      h: "Health first, beauty second",
      parrafos: [
        "That idea guides everything we do. Before we talk about a treatment, we want to know how you are, what's on your mind and what you'd like to achieve.",
        "180° Med Spa brings aesthetic care like facials, laser hair removal and clinical pedicures together with treatments that start with a medical evaluation, such as wrinkle relaxers, dermal fillers and weight management.",
        "We opened in Dallas in July 2023 and have already treated more than 100 cases. It's led by Alejandra Torrealba, owner and lead esthetician, with more than 23 years of experience.",
        "Everyone is welcome here. Come with questions, in a hurry or a little nervous. We'll explain things in plain words, and you decide.",
      ],
      cta: "See treatments and prices",
    },
    equipo: {
      h: "The person behind 180° Med Spa", p: "Alejandra is a licensed esthetician who runs the spa with one clear idea: care that's calm and never pushy.",
      datos: ["More than 23 years of experience", "Listens before recommending", "Explains every step", "Takes time for your questions"],
    },
    cifras: { h: "180° Med Spa in numbers", anos: "years of experience, Alejandra", abiertos: "open in Dallas since July", casos: "cases treated", google: "out of 5 on Google, from 48 reviews", fecha: "Rating and reviews as of December 30, 2026.", leer: "Read the reviews" },
    cuidado: {
      h: "How we care for you", p: "Four things you can expect at every visit.",
      puntos: [
        ["A plan for you", "We start with your skin, your routine and what you want to achieve. There's no one-size-fits-all."],
        ["Your health comes first", "We ask about your health before we begin. Wrinkle relaxers, fillers and weight management start with a medical evaluation. Before an injectable, it's done by a Nurse Practitioner."],
        ["Clear prices", "You'll know your options, aftercare and price before we begin. No surprises."],
        ["In your language", "We speak English and Spanish. Use whichever feels most comfortable."],
      ],
    },
    espacio: { h: "A place to slow down", p: "A quiet space with a treatment room, a waiting area and a coffee corner for you.", fotos: [["cabina", "Treatment room"], ["visita", "Waiting area"], ["rincon-cafe", "Coffee corner"]] },
    trat: { h: "What we do in Dallas", p: "Six treatments, with starting prices and simple explanations." },
    preguntas: {
      h: "Questions about the spa",
      items: [
        { p: "Where is 180° Med Spa located?", r: "At 17430 Campbell Rd, Suite 108, Dallas, TX 75252. We're in North Dallas, close to Plano and Richardson." },
        { p: "What is a med spa?", r: "It's a place that combines aesthetic care, like a facial, with treatments that call for a medical evaluation, like wrinkle relaxers or fillers." },
        { p: "Do you speak Spanish?", r: "Yes. We care for you in English and Spanish, from your first message to the end of your visit." },
        { p: "Do I need an appointment?", r: "Yes, we see people by appointment so you get the time you need. Book online, and message us on WhatsApp if you need a hand." },
        { p: "What days are you open?", r: "Wednesday to Sunday. We're closed on Mondays and Tuesdays." },
      ],
    },
    visita: { h: "Find us in North Dallas", p: "We're on Campbell Rd, a few minutes from Plano and Richardson." },
  },
};
