import type { Idioma } from "./tratamientos";

// Respuestas completas a "¿Qué es…?": se entienden solas, aunque una IA cite solo este párrafo.
export const definiciones: Record<string, Record<Idioma, { p: string; r: string }>> = {
  "pedicure-clinico": {
    es: { p: "¿Qué es el pedicure clínico?", r: "El pedicure clínico es un cuidado dedicado a las uñas, la piel y los talones, más que al esmalte. Es para quien tiene callosidades, talones secos o uñas gruesas. En 180° Med Spa, en el norte de Dallas, la consulta va desde $50 y el servicio desde $90." },
    en: { p: "What is a clinical pedicure?", r: "A clinical pedicure is unhurried care for your nails, skin and heels, focused on your feet more than on polish. It suits people with calluses, dry heels or thick nails. At 180° Med Spa in North Dallas, consultations start at $50 and the service at $90." },
  },
  faciales: {
    es: { p: "¿Qué es un facial?", r: "Un facial es un cuidado que limpia, hidrata y consiente tu rostro según lo que necesite tu piel ese día. En 180° Med Spa, en el norte de Dallas, puedes elegir, entre otros, el básico por $100, la limpieza profunda de poros por $145 o el premium por $180. También es para quien viene por primera vez." },
    en: { p: "What is a facial?", r: "A facial is care that cleanses, hydrates and pampers your face based on what your skin needs that day. 180° Med Spa in North Dallas offers several, including basic for $100, deep pore cleansing for $145 and premium for $180. First-timers are welcome." },
  },
  "depilacion-laser": {
    es: { p: "¿Qué es la depilación láser?", r: "La depilación láser es una serie de sesiones que reducen poco a poco el crecimiento del vello. Es una opción para quien quiere afeitarse menos. En 180° Med Spa, en el norte de Dallas, primero revisamos tu piel y tu vello para ver si te conviene. Cuesta desde $20 por zona." },
    en: { p: "What is laser hair removal?", r: "Laser hair removal is a series of sessions that gradually reduce hair growth. It's an option for people who want to shave less. At 180° Med Spa in North Dallas, we first check your skin and hair to see if it's a good fit. Prices start at $20 per area." },
  },
  "toxina-botulinica": {
    es: { p: "¿Qué es la toxina botulínica?", r: "La toxina botulínica se aplica con inyecciones que relajan de forma temporal ciertos músculos y suavizan las líneas de expresión de la frente, el entrecejo o el contorno de los ojos. Requiere antes un examen de buena fe con un Nurse Practitioner. En 180° Med Spa, en el norte de Dallas, cuesta desde $10 por unidad, más $35 del examen." },
    en: { p: "What are wrinkle relaxers?", r: "Wrinkle relaxers are botulinum toxin injections that temporarily relax certain muscles and soften expression lines on the forehead, between the brows or around the eyes. They require a Good Faith Exam with a Nurse Practitioner first. At 180° Med Spa in North Dallas, prices start at $10 per unit, plus $35 for the exam." },
  },
  "rellenos-faciales": {
    es: { p: "¿Qué son los rellenos faciales?", r: "Los rellenos faciales son inyecciones que aportan volumen o definición en zonas como los labios, el mentón o los pómulos. Requieren antes un examen de buena fe con un Nurse Practitioner. En 180° Med Spa, en el norte de Dallas, el precio va desde $350 en mentón o pómulos y es de $550 en labios. El examen cuesta $35 aparte." },
    en: { p: "What are dermal fillers?", r: "Dermal fillers are injections that add volume or definition to areas such as the lips, chin or cheeks. They require a Good Faith Exam with a Nurse Practitioner first. At 180° Med Spa in North Dallas, prices start at $350 for chin or cheeks and are $550 for lips. The exam is $35, charged separately." },
  },
  "control-de-peso": {
    es: { p: "¿Qué es el control de peso?", r: "El control de peso es un programa con evaluación y seguimiento. Puede incluir medicamento solo si un profesional autorizado lo receta, y la evaluación define si es adecuado para ti. En 180° Med Spa, en el norte de Dallas, la consulta cuesta $50, la evaluación médica $35 aparte y el programa va desde $125 por semana." },
    en: { p: "What is the weight management program?", r: "Weight management is a program with evaluation and follow-up. It may include medication only if a licensed professional prescribes it, and the evaluation decides whether it's right for you. At 180° Med Spa in North Dallas, the consultation is $50, the medical evaluation is $35 extra and the program starts at $125 per week." },
  },
};
