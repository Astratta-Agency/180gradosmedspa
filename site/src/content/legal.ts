import type { Idioma } from "./tratamientos";

type Legal = { h: string; p: string; bloques: [string, string[]][] };

// Textos legales. Revisar aquí si cambia la política de citas en GlossGenius o si se agrega medición, cookies o formularios.
export const legal: Record<"privacidad" | "terminos", Record<Idioma, Legal>> = {
  privacidad: {
    es: {
      h: "Política de privacidad",
      p: "Aquí te contamos qué pasa con tus datos cuando visitas este sitio, reservas una cita o nos escribes.",
      bloques: [
        ["Quiénes somos", ["Este sitio es de 180° Med Spa, nombre comercial (DBA) de 180° Beauty Med Spa LLC, en 17430 Campbell Rd, Suite 108, Dallas, TX 75252. Esta política cubre 180gradosmedspa.com."]],
        ["Qué datos recoge este sitio", ["Este sitio no tiene formularios, no crea cuentas y no te pide nombre, teléfono ni datos de salud. Tampoco usa cookies de publicidad ni herramientas para medir visitas.", "La empresa que aloja el sitio, Vercel, procesa datos técnicos para mostrarlo y protegerlo. Por ejemplo, tu dirección IP, el tipo de navegador y la página que pides."]],
        ["Qué se guarda en tu dispositivo", ["Si cierras el aviso para IA, tu navegador lo recuerda para no mostrarlo otra vez. Ese dato se queda en tu dispositivo y no te identifica. Puedes borrarlo desde los ajustes del navegador."]],
        ["Cuando reservas una cita", ["Las citas se reservan en GlossGenius, un servicio aparte. Allí das los datos que te pida para tu cita, y se aplica su política de privacidad. Nosotros recibimos esos datos para atenderte, confirmar tu cita y enviarte recordatorios por WhatsApp o mensaje de texto."]],
        ["Cuando nos escribes o nos llamas", ["Si nos contactas por WhatsApp, teléfono o redes sociales, vemos tu número o perfil y lo que decidas contarnos. Lo usamos para responderte y ayudarte con tu cita. Cada aplicación tiene también su propia política.", "No envíes datos delicados de tu salud si no hace falta. Podemos hablarlo en persona."]],
        ["Con quién se comparten", ["Este sitio no vende tus datos ni los comparte para mostrarte publicidad. Los servicios que mencionamos aquí los reciben solo cuando los usas."]],
        ["Enlaces a otros sitios", ["Encontrarás enlaces a GlossGenius, WhatsApp, Google, Instagram, TikTok y Facebook. Cuando los abres, se aplican sus políticas."]],
        ["Menores de edad", ["Este sitio está pensado para personas adultas y no recoge datos de menores a sabiendas."]],
        ["Tus opciones", ["Puedes pedirnos ver, corregir o borrar los datos que tengamos sobre ti. Escríbenos por WhatsApp o llámanos. Es posible que debamos conservar algunos registros si la ley lo exige."]],
        ["Cambios", ["Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha."]],
      ],
    },
    en: {
      h: "Privacy Policy",
      p: "Here's what happens with your information when you visit this site, book a visit or message us.",
      bloques: [
        ["Who we are", ["This site belongs to 180° Med Spa, the business name (DBA) of 180° Beauty Med Spa LLC, at 17430 Campbell Rd, Suite 108, Dallas, TX 75252. This policy covers 180gradosmedspa.com."]],
        ["What this site collects", ["This site has no forms, creates no accounts and doesn't ask for your name, phone number or health information. It doesn't use advertising cookies or visitor tracking tools either.", "Vercel, the company that hosts the site, processes technical data to deliver and protect it. Examples are your IP address, your browser type and the page you request."]],
        ["What's saved on your device", ["If you close the notice for AI, your browser remembers it so it doesn't show again. That stays on your device and doesn't identify you. You can clear it in your browser settings."]],
        ["When you book a visit", ["Visits are booked through GlossGenius, a separate service. You give the details it asks for there, and its privacy policy applies. We receive those details to care for you, confirm your visit and send you reminders by WhatsApp or text message."]],
        ["When you message or call us", ["If you contact us by WhatsApp, phone or social media, we see your number or profile and whatever you choose to tell us. We use it to reply and help with your visit. Each app also has its own policy.", "Please don't send sensitive health details unless they're needed. We can talk about them in person."]],
        ["Who it's shared with", ["This site doesn't sell your information or share it to show you ads. The services mentioned here receive it only when you use them."]],
        ["Links to other sites", ["You'll find links to GlossGenius, WhatsApp, Google, Instagram, TikTok and Facebook. Once you open them, their policies apply."]],
        ["Minors", ["This site is meant for adults and doesn't knowingly collect information from minors."]],
        ["Your choices", ["You can ask us to show, correct or delete the information we have about you. Message us on WhatsApp or call us. We may need to keep some records if the law requires it."]],
        ["Changes", ["If we change this policy, we'll post the new version here with its date."]],
      ],
    },
  },
  terminos: {
    es: {
      h: "Términos y condiciones",
      p: "Estas son las reglas para usar este sitio y reservar con nosotros, explicadas de forma sencilla.",
      bloques: [
        ["Al usar este sitio", ["Al navegar por 180gradosmedspa.com o reservar una cita con 180° Med Spa, nombre comercial (DBA) de 180° Beauty Med Spa LLC, aceptas estos términos. Si algo no te queda claro, pregúntanos antes de reservar."]],
        ["Información general, no consejo médico", ["Lo que lees aquí es informativo y no reemplaza una consulta con un profesional de la salud. En una urgencia médica, llama al 911.", "Cada persona es distinta. Los resultados pueden variar y no los garantizamos."]],
        ["Evaluación antes del tratamiento", ["La toxina, los rellenos y el control de peso requieren una evaluación previa. Cuesta $35 y se cobra aparte. Antes de un inyectable, esa evaluación es un examen de buena fe (Good Faith Exam) con un Nurse Practitioner. Después de evaluarte, es posible que te recomendemos otra opción, esperar o consultar a tu médico.", "Cuéntanos con honestidad sobre tu salud, alergias, medicamentos, embarazo o heridas. Lo necesitamos para cuidarte bien."]],
        ["Citas", ["Las citas se reservan en línea en GlossGenius, que tiene sus propios términos. Te enviamos un recordatorio 24 horas antes por WhatsApp o mensaje de texto."]],
        ["Cambios y cancelaciones", ["Puedes cambiar o cancelar sin costo si nos avisas con 72 horas o más de anticipación.", "Si cancelas con menos de 72 horas o no asistes, se cobra el 60 % del valor de la cita. Si tuviste una emergencia, cuéntanos y revisamos tu caso.", "Para avisarnos, escríbenos por WhatsApp o llámanos."]],
        ["Precios y pagos", ["Los precios del sitio son en dólares y son precios iniciales. El total depende del servicio y te lo confirmamos antes de comenzar. Los precios pueden cambiar.", "Si ves un cobro que no entiendes, escríbenos y lo revisamos contigo."]],
        ["Reseñas", ["Las reseñas que mostramos son una selección de opiniones públicas de Google. Cuentan experiencias personales y no prometen un resultado."]],
        ["Contenido del sitio", ["Los textos, las fotos y el logotipo son de 180° Med Spa o se usan con permiso. Puedes compartir enlaces y citar datos con su fuente. Para usar nuestras fotos o nuestro logotipo, pídenos permiso."]],
        ["Otros sitios", ["Enlazamos a servicios como GlossGenius, WhatsApp y Google. No controlamos su contenido ni su funcionamiento."]],
        ["Ley aplicable", ["Estos términos se rigen por las leyes del estado de Texas. Nada de lo que dicen aquí limita los derechos que te da la ley."]],
        ["Cambios", ["Podemos actualizar estos términos. La versión vigente es la que está publicada aquí, con su fecha."]],
      ],
    },
    en: {
      h: "Terms and Conditions",
      p: "These are the rules for using this site and booking with us, in plain words.",
      bloques: [
        ["Using this site", ["By browsing 180gradosmedspa.com or booking a visit with 180° Med Spa, the business name (DBA) of 180° Beauty Med Spa LLC, you accept these terms. If something isn't clear, ask us before you book."]],
        ["General information, not medical advice", ["What you read here is informational and doesn't replace a consultation with a health professional. In a medical emergency, call 911.", "Everyone is different. Results may vary and we don't guarantee them."]],
        ["Evaluation before treatment", ["Wrinkle relaxers, fillers and weight management require an evaluation first. It costs $35 and is charged separately. Before an injectable, that evaluation is a Good Faith Exam with a Nurse Practitioner. Once we've evaluated you, we may recommend another option, waiting or seeing your doctor.", "Please be honest about your health, allergies, medications, pregnancy or wounds. We need it to care for you well."]],
        ["Visits", ["Visits are booked online through GlossGenius, which has its own terms. We send you a reminder 24 hours before by WhatsApp or text message."]],
        ["Changes and cancellations", ["You can change or cancel at no cost if you tell us 72 hours or more in advance.", "If you cancel with less than 72 hours' notice or don't show up, we charge 60% of the value of the visit. If you had an emergency, tell us and we'll review your case.", "To let us know, message us on WhatsApp or call us."]],
        ["Prices and payments", ["Prices on this site are in US dollars and are starting prices. The total depends on the service, and we confirm it before we begin. Prices may change.", "If you see a charge you don't understand, message us and we'll go over it with you."]],
        ["Reviews", ["The reviews we show are a selection of public Google reviews. They describe personal experiences and don't promise a result."]],
        ["Site content", ["The text, photos and logo belong to 180° Med Spa or are used with permission. You're welcome to share links and quote facts with their source. To use our photos or logo, please ask us."]],
        ["Other sites", ["We link to services such as GlossGenius, WhatsApp and Google. We don't control their content or how they work."]],
        ["Governing law", ["These terms are governed by the laws of the State of Texas. Nothing here limits the rights the law gives you."]],
        ["Changes", ["We may update these terms. The version in force is the one posted here, with its date."]],
      ],
    },
  },
};
