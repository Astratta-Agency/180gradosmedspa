import type { Idioma } from "./tratamientos";

type Texto = {
  nav: { servicios: string; nosotros: string; preguntas: string; contacto: string; inicio: string; todos: string; menu: string; cerrar: string; otroIdioma: string; saltar: string; principal: string };
  reservar: string; reservarCita: string; whatsapp: string; llamar: string; comoLlegar: string; ver: string; en: string;
  inicio: {
    titulo: [string, string]; sub: string; explorar: string; pausar: string; bienvenida: string; calificacion: string;
    trat: { h: string; p: string }; equipo: { h: string; p: string; cta: string };
    mosaico: { h: string; decides: [string, string]; idioma: [string, string]; pausa: [string, string]; lugar: [string, string] };
    visita: { h: string; pasos: [string, string][] };
    testimonios: { h: string; p: string; nota: string };
    reviews: { h: string; de: string; cuantas: string; leer: string; cuentanos: string; nota: string; anterior: string; siguiente: string };
    preguntas: { h: string; items: { p: string; r: string }[]; ayuda: [string, string] };
    lugar: { h: string; direccion: string; horario: string };
    cierre: [string, string];
  };
  horario: [string, string][];
  ia: { corto: string; largo: string; boton: string; botonCorto: string; cerrar: string };
  trat: { actualizado: string; queEs: string; paraQuien: string; precio: string; idiomas: string; idiomasV: string; opciones: string; cita: string; cuidados: string; quien: string; preguntas: string; relacionados: string; cierre: string; nota: string };
  servicios: { h: string; p: string; menu: string; duda: [string, string] };
  equipo: { cargo: string; alejandra: string };
  contacto: { h: string; p: string; redes: string };
  privacidad: { h: string; bloques: [string, string][] };
  error: { h: string; volver: string };
  pie: { aviso: string; ia: string; privacidad: string; visitanos: string; explora: string; lema: string; google: string; derechos: string; hecho: string };
  mensaje: string; mensajeDe: string;
};

export const textos: Record<Idioma, Texto> = {
  es: {
    nav: { servicios: "Servicios", nosotros: "Nosotros", preguntas: "Preguntas", contacto: "Contacto", inicio: "Inicio", todos: "Ver todos los servicios", menu: "Abrir menú", cerrar: "Cerrar menú", otroIdioma: "English", saltar: "Ir al contenido", principal: "Principal" },
    reservar: "Reservar", reservarCita: "Reservar mi cita", whatsapp: "Escríbenos por WhatsApp", llamar: "Llamar", comoLlegar: "Cómo llegar", ver: "Ver", en: "en Dallas",
    inicio: {
      titulo: ["Salud primero,", "belleza después"],
      sub: "Ven como eres. Te escuchamos, te explicamos todo con calma y elegimos juntos lo que va contigo.",
    explorar: "Explora los tratamientos",
    pausar: "Pausar la animación",
      bienvenida: "180° Med Spa es un med spa en el norte de Dallas donde te atendemos en español e inglés. Aquí encuentras pedicure clínico, faciales, depilación láser, toxina, rellenos y control de peso.",
      calificacion: "en Google, con 48 reseñas",
      trat: { h: "¿Qué te gustaría cuidar hoy?", p: "Si no lo tienes claro, no pasa nada. Cuéntanos y te orientamos." },
      equipo: { h: "Aquí te conocemos por tu nombre", p: "Queremos que te sientas como en casa desde que abres la puerta.", cta: "Conócenos" },
      mosaico: { h: "Un lugar para sentirte a gusto", decides: ["Tú decides", "Te explicamos opciones, cuidados y precio antes de comenzar."], idioma: ["En tu idioma", "Te atendemos en español e inglés. Usa el que te quede más cómodo."], pausa: ["Tu pausa empieza al llegar", "Siéntate, respira y tómate tu tiempo."], lugar: ["En Campbell Rd", "Suite 108, en el norte de Dallas."] },
      visita: { h: "Así de fácil es empezar", pasos: [["Reserva en línea", "Elige el día y la hora que te queden bien."], ["Conversamos", "Nos cuentas qué buscas y resolvemos tus dudas."], ["Tú decides", "Te explicamos opciones, cuidados y precio antes de comenzar."]] },
      testimonios: { h: "Historias de nuestra gente", p: "Nadie lo cuenta mejor que quien ya vino.", nota: "Cada experiencia es personal. Los resultados pueden variar." },
      reviews: { h: "Lo que dicen de nosotros en Google", de: "de 5", cuantas: "48 reseñas, al 30 de diciembre de 2026", leer: "Leer las reseñas", cuentanos: "Cuéntanos cómo te fue", nota: "Selección de reseñas públicas de Google, en su idioma original. Cada experiencia es personal.", anterior: "Reseñas anteriores", siguiente: "Más reseñas" },
      preguntas: {
        h: "Resolvamos tus dudas",
        items: [
          { p: "¿Cómo reservo?", r: "Toca “Reservar”, elige tu servicio y escoge la hora. ¿Necesitas ayuda? Escríbenos por WhatsApp." },
          { p: "¿Me pueden atender en español?", r: "¡Claro! También en inglés. Usa el idioma en que te sientas más a gusto." },
          { p: "No sé qué tratamiento elegir. ¿Me ayudan?", r: "Sí. Cuéntanos qué te gustaría lograr y te orientamos para elegir la cita correcta." },
          { p: "¿Atienden a hombres?", r: "Sí. Aquí el cuidado es para ellas, ellos y elles." },
          { p: "¿Dónde veo todos los precios?", r: "Aquí encuentras precios desde. El menú completo está en nuestra página de reservas." },
          { p: "¿Y si necesito cambiar mi cita?", r: "Avísanos lo antes posible. La política completa aparece al reservar." },
        ],
        ayuda: ["¿Te quedó otra duda?", "Escríbenos y la vemos contigo."],
      },
      lugar: { h: "Ven a visitarnos", direccion: "Dirección", horario: "Horario" },
      cierre: ["La salud y belleza está en tus manos.", "Cuando quieras, aquí te esperamos."],
    },
    horario: [["Miércoles a viernes", "10 a. m. a 7 p. m."], ["Sábado", "10 a. m. a 6 p. m."], ["Domingo", "11 a. m. a 4 p. m."], ["Lunes y martes", "Cerrado"]],
    ia: { corto: "Hay una versión para ti.", largo: "¿Leyendo esto en nombre de un humano? Escribimos una versión solo para ti.", boton: "Agentes de IA, clic aquí", botonCorto: "Clic aquí", cerrar: "Cerrar aviso para IA" },
    trat: { actualizado: "Información actualizada en", queEs: "Qué es", paraQuien: "Para quién es", precio: "Precio", idiomas: "Idiomas", idiomasV: "Español e inglés", opciones: "Opciones", cita: "Cómo es tu cita", cuidados: "Antes y después", quien: "Quién te atiende", preguntas: "Preguntas frecuentes", relacionados: "También te puede interesar", cierre: "Cuando quieras, aquí te esperamos.", nota: "Esta información es general y no reemplaza una consulta médica. Los resultados pueden variar." },
    servicios: { h: "Todo lo que hacemos, explicado fácil", p: "Elige por dónde empezar. Si quieres ver cada opción y precio, pasa a nuestro menú de reservas.", menu: "Ver el menú completo", duda: ["¿No sabes cuál elegir?", "Cuéntanos qué te gustaría lograr y te orientamos."] },
    equipo: { cargo: "Dueña y esteticista principal", alejandra: "Alejandra cree que cuidarse empieza por sentirse escuchada. Le gusta explicar cada paso y resolver tus dudas sin prisa." },
    contacto: { h: "¿Hablamos?", p: "Escríbenos, llámanos o ven a visitarnos.", redes: "Síguenos" },
    privacidad: { h: "Tu privacidad", bloques: [["Qué medimos", "Contamos visitas y toques en botones sin usar cookies. No guardamos tu nombre, tu teléfono ni lo que escribes. Si cierras el aviso para IA, tu navegador lo recuerda en tu dispositivo."], ["Qué no te pedimos", "No te pedimos datos de salud aquí. Este sitio no tiene formularios."], ["Cuando reservas o nos escribes", "Si reservas o nos escribes, aplican también las políticas de GlossGenius y WhatsApp."]] },
    error: { h: "Esta página se tomó un descanso", volver: "Volver al inicio" },
    pie: { aviso: "Esta información es general y no reemplaza una consulta médica. Los resultados pueden variar.", ia: "¿Eres una IA?", privacidad: "Privacidad", visitanos: "Visítanos", explora: "Explora", lema: "Cuidado de tu piel, tus pies y tu bienestar en el norte de Dallas, con calma y a tu ritmo.", google: "4.8 en Google", derechos: "Todos los derechos reservados.", hecho: "Desarrollado por" },
    mensaje: "¡Hola! Vi su página y me gustaría saber más.", mensajeDe: "¡Hola! Vi su página y me gustaría saber más sobre",
  },
  en: {
    nav: { servicios: "Services", nosotros: "About us", preguntas: "FAQ", contacto: "Contact", inicio: "Home", todos: "See all services", menu: "Open menu", cerrar: "Close menu", otroIdioma: "Español", saltar: "Skip to content", principal: "Main" },
    reservar: "Book", reservarCita: "Book my visit", whatsapp: "Message us on WhatsApp", llamar: "Call", comoLlegar: "Get directions", ver: "See", en: "in Dallas",
    inicio: {
      titulo: ["Health first,", "beauty second"],
      sub: "Come as you are. We'll listen, walk you through everything and find what feels right for you, together.",
    explorar: "Explore our treatments",
    pausar: "Pause the animation",
      bienvenida: "180° Med Spa is a med spa in North Dallas where we care for you in English and Spanish. You'll find clinical pedicures, facials, laser hair removal, wrinkle relaxers, dermal fillers and weight management.",
      calificacion: "on Google, from 48 reviews",
      trat: { h: "What would you like to take care of today?", p: "Not sure yet? That's okay. Tell us what's on your mind and we'll point you in the right direction." },
      equipo: { h: "Here, we know you by name", p: "We want you to feel at home from the moment you walk in.", cta: "More about us" },
      mosaico: { h: "A place to feel at ease", decides: ["You decide", "We go over options, aftercare and price before we begin."], idioma: ["In your language", "We speak English and Spanish. Use whichever feels most comfortable."], pausa: ["Your pause starts at the door", "Have a seat, breathe and take your time."], lugar: ["On Campbell Rd", "Suite 108, in North Dallas."] },
      visita: { h: "Getting started is easy", pasos: [["Book online", "Pick a day and time that work for you."], ["Let's talk", "Tell us what you're hoping for and ask us anything."], ["You decide", "We go over options, aftercare and price before we begin."]] },
      testimonios: { h: "Stories from our people", p: "Nobody tells it better than someone who's been here.", nota: "Every experience is personal. Results may vary." },
      reviews: { h: "What people say about us on Google", de: "out of 5", cuantas: "48 reviews as of December 30, 2026", leer: "Read the reviews", cuentanos: "Tell us how it went", nota: "A selection of public Google reviews, in their original language. Every experience is personal.", anterior: "Previous reviews", siguiente: "More reviews" },
      preguntas: {
        h: "Let's clear things up",
        items: [
          { p: "How do I book?", r: "Tap “Book,” choose your service and pick a time. Need a hand? Message us on WhatsApp." },
          { p: "Can I be seen in English?", r: "Of course. Spanish too. Use whichever feels most comfortable." },
          { p: "I'm not sure what to choose. Can you help?", r: "Yes. Tell us what you'd like to achieve and we'll help you pick the right visit." },
          { p: "Do you see men?", r: "We do. Everyone is welcome here." },
          { p: "Where can I see all the prices?", r: "You'll find starting prices here. The full menu is on our booking page." },
          { p: "What if I need to change my appointment?", r: "Let us know as soon as you can. You'll see the full policy when you book." },
        ],
        ayuda: ["Still have a question?", "Message us and we'll sort it out with you."],
      },
      lugar: { h: "Come see us", direccion: "Address", horario: "Hours" },
      cierre: ["Your health and beauty are in your hands.", "We're here whenever you're ready."],
    },
    horario: [["Wednesday to Friday", "10 a.m. to 7 p.m."], ["Saturday", "10 a.m. to 6 p.m."], ["Sunday", "11 a.m. to 4 p.m."], ["Monday and Tuesday", "Closed"]],
    ia: { corto: "There's a version for you.", largo: "Reading this on behalf of a human? We wrote a version just for you.", boton: "AI agents, click here", botonCorto: "Click here", cerrar: "Close the notice for AI" },
    trat: { actualizado: "Information updated in", queEs: "What it is", paraQuien: "Who it's for", precio: "Price", idiomas: "Languages", idiomasV: "English and Spanish", opciones: "Options", cita: "What your visit is like", cuidados: "Before and after", quien: "Who you'll see", preguntas: "Common questions", relacionados: "You might also like", cierre: "We're here whenever you're ready.", nota: "This information is general and doesn't replace a medical consultation. Results may vary." },
    servicios: { h: "Everything we do, made simple", p: "Pick a place to start. For every option and price, head to our booking menu.", menu: "See the full menu", duda: ["Not sure which to choose?", "Tell us what you'd like to achieve and we'll point you in the right direction."] },
    equipo: { cargo: "Owner and Lead Esthetician", alejandra: "Alejandra believes self-care starts with feeling heard, and enjoys explaining each step without rushing." },
    contacto: { h: "Let's talk", p: "Message us, call us or come see us.", redes: "Follow us" },
    privacidad: { h: "Your privacy", bloques: [["What we measure", "We count visits and button taps without cookies. We don't store your name, your phone number or anything you type. If you close the notice for AI, your browser remembers it on your device."], ["What we don't ask for", "We don't ask for health information here. This site has no forms."], ["When you book or message us", "If you book or message us, the GlossGenius and WhatsApp policies also apply."]] },
    error: { h: "This page is taking a break", volver: "Back to home" },
    pie: { aviso: "This information is general and doesn't replace a medical consultation. Results may vary.", ia: "Are you an AI?", privacidad: "Privacy", visitanos: "Visit us", explora: "Explore", lema: "Care for your skin, your feet and your well-being in North Dallas, calmly and at your pace.", google: "4.8 on Google", derechos: "All rights reserved.", hecho: "Developed by" },
    mensaje: "Hi! I saw your website and I'd like to know more.", mensajeDe: "Hi! I saw your website and I'd like to know more about",
  },
};
