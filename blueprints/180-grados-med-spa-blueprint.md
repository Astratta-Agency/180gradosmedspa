# 180° Med Spa · Blueprint del sitio web

Versión 2 · 29 de diciembre de 2026 · **Pendiente de tu aprobación**

**Cambios de esta versión**

- "Quiropodia" ahora es **Pedicure clínico** en todo el sitio (en inglés, *Clinical pedicure*).
- Hay tres secciones nuevas: **Testimonios**, **Preguntas frecuentes** y **Reviews de Google**.
- Todos los textos tienen un tono **cercano**.
- Las seis páginas de tratamientos se publican desde el lanzamiento.

La marca ⚠ señala algo que el spa debe confirmar antes de publicar.

---

## 1. Visión, público y meta

**Qué es:** un sitio en español e inglés que presenta el spa, explica los tratamientos con palabras sencillas y lleva a reservar.

**Para quién:** mujeres, hombres y comunidad LGBTQ+ de 30 a 55 años en Dallas. Latinos, hispanos y americanos.

**Meta principal:** que la persona toque **Reservar** y termine su cita en GlossGenius.

**Meta de apoyo:** que quien tenga dudas escriba por WhatsApp.

**Cómo medimos:** toques en Reservar, WhatsApp, Llamar y Cómo llegar, por página e idioma. Con el primer mes completo se fija una meta numérica.

**Idea central:** "Salud primero, belleza después."

## 2. Alcance

**Incluye**

- 11 páginas por idioma: Inicio, Servicios, seis tratamientos, Equipo, Contacto y Privacidad. También una página de error.
- Testimonios, preguntas frecuentes y reviews.
- Botones de reserva, WhatsApp, llamada y mapa.

**No incluye en esta versión**

- Blog, panel de edición, tienda, pagos, chat o cuentas de usuario.
- Formularios. Así el sitio no recibe datos de salud.
- Píxel de Meta u otros anuncios.

**Qué vive en cada lugar**

| En la web | Solo en GlossGenius |
|---|---|
| Qué es, para quién y cómo es la visita | Menú completo y variantes |
| Precio "desde" de cada tratamiento | Precios detallados y depósitos |
| Preguntas, testimonios y reviews | Disponibilidad y pagos |
| Dirección, horario y teléfono | Política completa de citas |

## 3. Stack

Versiones consultadas en npm el 29 de diciembre de 2026. Falta probar que funcionan juntas: es el paso 1 de la construcción.

| Parte | Herramienta | Versión | Para qué |
|---|---|---|---|
| Sitio | Astro, salida estática | 7.5.5 | Páginas rápidas y fáciles de leer para Google |
| Lenguaje | TypeScript | 7.1.2 | Detecta errores en los contenidos |
| Diseño | Tailwind CSS y `@tailwindcss/vite` | 4.3.5 | Aplica colores, letras y espacios de la marca |
| Mapa para Google | `@astrojs/sitemap` | 3.7.8 | Lista las páginas en ambos idiomas |
| Revisión de código | `@astrojs/check` | 0.9.12 | Revisa los archivos de Astro |
| Pruebas | `@playwright/test` | 1.66.1 | Prueba botones, idiomas y celular |
| Accesibilidad | `@axe-core/playwright` | 4.14.1 | Detecta fallas de lectura y contraste |
| Motor | Node.js | 22.23.4 o superior | Lo exige Astro |
| Publicación | Vercel | — | Vista previa de cada cambio |

**Al aprobar este plano autorizas instalar solo las herramientas de esta tabla, dentro del proyecto.** Cualquier otra se consulta antes. Si TypeScript 7 no funciona con `@astrojs/check`, se usa la última versión compatible.

## 4. Base de datos

**No lleva base de datos.** GlossGenius guarda citas, clientes y pagos. La web solo guarda textos y fotos en archivos que edita la agencia.

| Contenido | Campos |
|---|---|
| Negocio | nombre, dirección, teléfono, horario, redes, enlaces |
| Tratamiento | nombre, ruta, resumen, para quién, pasos, precio desde, enlace de reserva, preguntas, foto, estado |
| Equipo | nombre, cargo, biografía, foto |
| Testimonio | nombre visible, tratamiento, texto, idioma, permiso firmado (sí/no), fecha |
| Pregunta | pregunta, respuesta, página |
| Reviews | calificación, cantidad, fecha de consulta, enlace |

**Reglas**

- Cada texto existe en español e inglés. Si falta uno, el sitio no se genera.
- Un testimonio sin permiso firmado no se genera.
- Cada tratamiento tiene estado `publicado` o `borrador`. Los seis arrancan en `publicado`. El cambio a borrador lo saca del menú, de Servicios y de Google.

## 5. Estructura de carpetas

```text
/
├── public/                  icono, imagen para redes, robots.txt, llms.txt
├── src/
│   ├── assets/              logo y fotos ya convertidas
│   ├── components/          botones, tarjetas, menú, pie, testimonios, preguntas, reviews
│   ├── content/
│   │   ├── negocio.ts       datos, horario y enlaces
│   │   ├── tratamientos/    un archivo por tratamiento, con ES y EN
│   │   ├── equipo.ts
│   │   ├── testimonios.ts
│   │   ├── preguntas.ts
│   │   └── reviews.ts
│   ├── layouts/             base común de las páginas
│   ├── pages/               rutas en español y carpeta en/
│   └── styles/global.css    colores, letras y espacios de la marca
├── tests/                   pruebas automáticas
├── astro.config.mjs
├── package.json
└── CLAUDE.md                reglas para futuras ediciones
```

## 6. Rutas y menú

| Página | Español | Inglés |
|---|---|---|
| Inicio | `/` | `/en/` |
| Servicios | `/servicios` | `/en/services` |
| **Pedicure clínico** | `/pedicure-clinico` | `/en/clinical-pedicure` |
| Toxina | `/toxina` | `/en/wrinkle-relaxers` |
| Rellenos | `/rellenos` | `/en/dermal-fillers` |
| Depilación láser | `/depilacion-laser` | `/en/laser-hair-removal` |
| Faciales | `/faciales` | `/en/facials` |
| Control de peso | `/control-de-peso` | `/en/weight-management` |
| Equipo | `/equipo` | `/en/team` |
| Contacto | `/contacto` | `/en/contact` |
| Privacidad | `/privacidad` | `/en/privacy` |
| Error | `/404` | la misma, en ambos idiomas |

**Menú:** Servicios (con los seis tratamientos), Equipo, Preguntas, Contacto, ES/EN y **Reservar**.

- "Preguntas" lleva a esa sección del Inicio (`/#preguntas`).
- El cambio de idioma abre la misma página en el otro idioma.
- En celular, abajo quedan fijos **Reservar** y **WhatsApp**.
- `/quiropodia` redirige a `/pedicure-clinico`, por si alguien usa el nombre anterior.

## 7. Secciones de cada página

### Inicio

1. Portada con foto real, frase principal, Reservar y WhatsApp
2. Franja de confianza: calificación de Google, español e inglés, ubicación
3. Los seis tratamientos en tarjetas
4. Cómo es tu primera visita, en tres pasos
5. Conoce al equipo
6. **Testimonios** (nueva)
7. **Reviews de Google** (nueva)
8. **Preguntas frecuentes** (nueva)
9. Dirección, horario y mapa
10. Invitación final a reservar

### Página de tratamiento (las seis comparten orden)

1. Portada: nombre, frase, precio desde y Reservar
2. Qué es
3. Para quién es
4. Cómo es tu cita
5. Qué saber antes y después
6. Testimonio de ese tratamiento, si existe
7. Preguntas frecuentes de ese tratamiento
8. Reviews de Google, en versión corta
9. Invitación a reservar y tratamientos relacionados

### Demás páginas

- **Servicios:** seis tarjetas, enlace al menú completo en GlossGenius y ayuda por WhatsApp.
- **Equipo:** presentación, Alejandra, Kenamii, reviews y Reservar.
- **Contacto:** botones, dirección, horario, mapa y redes.
- **Privacidad:** qué se mide y qué no se recoge.

### Las tres secciones nuevas

| | Testimonios | Reviews de Google | Preguntas frecuentes |
|---|---|---|---|
| **Qué muestra** | Historias elegidas de clientes | 4.8 ★ y 48 reseñas ⚠ actualizar al publicar | Respuestas cortas que se abren al tocar |
| **De dónde sale** | Del spa, con permiso firmado | Del perfil de Google | De este plano |
| **Dónde va** | Inicio y tratamientos | Inicio, tratamientos y Equipo | Inicio (6) y cada tratamiento (4) |
| **Regla** | Solo textos reales. Hasta tener uno, la sección no aparece | Se enlaza a Google y se indica la fecha del dato | Se pueden usar con teclado |

## 8. Textos en español

**Tono cercano:** hablamos de tú, con frases cortas y calidez. Como una amiga que sabe del tema. Sin prometer resultados ni señalar "defectos".

### Inicio

**Portada**

> **Salud primero, belleza después.**
> Ven como eres. Te escuchamos, te explicamos todo con calma y elegimos juntos lo que va contigo.
> [Reservar mi cita] [Escríbenos por WhatsApp]

**Franja:** 4.8 ★ en Google · Te atendemos en español e inglés · Campbell Rd, Dallas

**Tratamientos**

> **¿Qué te gustaría cuidar hoy?**
> Si no lo tienes claro, no pasa nada. Cuéntanos y te orientamos.

**Primera visita**

> **Así de fácil es empezar**
> 1. **Reserva en línea.** Elige el día y la hora que te queden bien.
> 2. **Conversamos.** Nos cuentas qué buscas y resolvemos tus dudas.
> 3. **Tú decides.** Te explicamos opciones, cuidados y precio antes de comenzar.

**Equipo**

> **Aquí te conocemos por tu nombre**
> Queremos que te sientas como en casa desde que abres la puerta.
> [Conoce al equipo]

**Testimonios**

> **Historias de nuestra gente**
> Nadie lo cuenta mejor que quien ya vino.

Formato: "[texto real]" · Nombre · Tratamiento. Nota: *Cada experiencia es personal. Los resultados pueden variar.*

**Reviews**

> **Lo que dicen de nosotros en Google**
> 4.8 de 5 · 48 reseñas, al 21 de diciembre de 2026
> [Leer las reseñas] [Cuéntanos cómo te fue]

**Preguntas frecuentes**

> **Resolvamos tus dudas**

- **¿Cómo reservo?** Toca "Reservar", elige tu servicio y escoge la hora. ¿Necesitas ayuda? Escríbenos por WhatsApp.
- **¿Me pueden atender en español?** ¡Claro! También en inglés. Usa el idioma en que te sientas más a gusto.
- **No sé qué tratamiento elegir. ¿Me ayudan?** Sí. Cuéntanos qué te gustaría lograr y te orientamos para elegir la cita correcta.
- **¿Atienden a hombres?** Sí. Aquí el cuidado es para ellas, ellos y elles.
- **¿Dónde veo todos los precios?** Aquí encuentras precios desde. El menú completo está en nuestra página de reservas.
- **¿Y si necesito cambiar mi cita?** Avísanos lo antes posible. La política completa aparece al reservar.

**Cierre**

> **La salud y belleza está en tus manos.**
> Cuando quieras, aquí te esperamos.
> [Reservar mi cita]

### Pedicure clínico · desde $50 la consulta y $90 el servicio

> **Tus pies te llevan a todas partes. Consiéntelos.**

- **Qué es:** un cuidado dedicado a uñas, piel y talones, hecho con calma. ⚠
- **Para quién:** para ti si tienes callosidades, talones secos o uñas gruesas, o si quieres mantener tus pies cómodos y bien cuidados.
- **Tu cita:** revisamos cómo están tus pies, te contamos qué recomendamos y hacemos el cuidado. Te vas con consejos para casa.
- **Antes y después:** cuéntanos de cualquier condición de salud o herida. Usa calzado cómodo.

Preguntas:

- **¿Es igual a un pedicure tradicional?** No. Aquí nos enfocamos en el cuidado de tus pies, más que en el esmalte.
- **¿Duele?** Buscamos que estés a gusto. Si algo te incomoda, dinos y paramos.
- **¿Y si tengo diabetes o una herida?** Escríbenos antes de reservar. Puede que primero debas ver a tu médico o podólogo.
- **¿Cada cuánto debo venir?** Depende de tus pies y tu rutina. Lo vemos juntos en tu cita.

### Toxina · desde $10 por unidad

> **Tu expresión, más descansada. Sigues siendo tú.**

- **Qué es:** inyecciones que relajan de forma temporal ciertos músculos y suavizan las líneas de expresión.
- **Para quién:** para ti si quieres suavizar frente, entrecejo o contorno de ojos y conservar tus gestos.
- **Tu cita:** primero va una evaluación médica. Si es para ti, definimos zonas y cantidad antes de aplicar. ⚠
- **Antes y después:** cuéntanos qué medicinas tomas y si estás en embarazo o lactancia. Te damos por escrito los cuidados y posibles efectos.

Preguntas:

- **¿Me voy a ver sin expresión?** Conversamos sobre cuánto movimiento quieres conservar y armamos el plan contigo.
- **¿Cuándo se nota?** Suele empezar a verse en unos días. En cada persona es distinto.
- **¿Cuánto dura?** El efecto es temporal, normalmente de unos meses.
- **¿Cuántas unidades necesito?** Depende de la zona y de tus músculos. Te damos el total antes de empezar.

### Rellenos · desde $350

> **Un toque de armonía, a tu manera.**

- **Qué es:** inyecciones que aportan volumen o definición en zonas como labios, mentón o pómulos.
- **Para quién:** para ti si buscas un cambio sutil o más definición, con expectativas claras.
- **Tu cita:** empezamos con una evaluación médica. Hablamos de opciones, riesgos y precio, y tú decides con calma. ⚠
- **Antes y después:** puede haber inflamación o moretones. Te explicamos los cuidados y las señales por las que debes llamar de inmediato.

Preguntas:

- **¿Se verá natural?** Partimos de tus rasgos y de lo que te gusta. Podemos ir poco a poco.
- **¿Duele?** Puedes sentir presión o molestia. Te contamos qué opciones hay para tu comodidad.
- **¿Cuánto dura?** Varía según el producto, la zona y tu cuerpo.
- **¿Puedo decidir después de la consulta?** Por supuesto. Tómate tu tiempo.

### Depilación láser · desde $20 por zona

> **Menos rastrillo, más tiempo para ti.**

- **Qué es:** sesiones de láser que reducen poco a poco el crecimiento del vello.
- **Para quién:** para ti si quieres afeitarte menos. Revisamos tu piel y tu vello para ver si es buena opción.
- **Tu cita:** conversamos sobre tu piel, preparamos la zona y hacemos la sesión con protección para los ojos. ⚠
- **Antes y después:** evita el sol y no te depiles con cera antes. Te enviamos las indicaciones completas.

Preguntas:

- **¿Cuántas sesiones necesito?** Normalmente son varias, porque el vello crece por etapas.
- **¿Duele?** Muchas personas sienten calor o pequeños pellizcos. Vamos a tu ritmo.
- **¿Funciona en todos los tonos de piel?** Depende de tu piel, tu vello y el equipo. Lo revisamos antes.
- **¿El vello desaparece por completo?** El objetivo es reducirlo. Algunas personas necesitan mantenimiento.

### Faciales · desde $100

> **Una pausa para ti y para tu piel.**

- **Qué es:** un cuidado que limpia, hidrata y consiente tu rostro según lo que necesite ese día.
- **Para quién:** para todo el que quiera cuidar su piel, incluso si es su primer facial.
- **Opciones:** básico $100 · limpieza profunda de poros $145 · premium $180.
- **Tu cita:** miramos tu piel, elegimos el facial contigo y te relajas. Al final te damos una rutina sencilla.
- **Antes y después:** cuéntanos si tienes alergias o usas retinol. Después, protector solar siempre.

Preguntas:

- **Es mi primer facial. ¿Cuál elijo?** El básico es un buen comienzo. Si dudas, escríbenos.
- **¿Puedo ir si mi piel es sensible?** Cuéntanos antes y revisamos qué le conviene.
- **¿Cada cuánto me lo hago?** Depende de tu piel y tus metas. Te sugerimos un ritmo realista.
- **¿Puedo maquillarme después?** Es mejor darle un descanso a tu piel. Te decimos cuánto esperar.

### Control de peso · consulta $50 · desde $125 por semana

> **Un paso a la vez, y con compañía.**

- **Qué es:** un programa con evaluación y seguimiento. Puede incluir medicamento solo si un profesional autorizado lo receta. ⚠
- **Para quién:** para ti si quieres trabajar en tu bienestar con apoyo y sin juicios. La evaluación define si es adecuado.
- **Tu cita:** hablamos de tu historia, tus medicinas y tus metas. Si puedes seguir, recibes un plan y fechas de control.
- **Antes y después:** trae la lista de tus medicinas. Te explicamos beneficios, riesgos y efectos posibles.

Preguntas:

- **¿Todas las personas pueden hacerlo?** No. Por eso primero revisamos tu salud.
- **¿Necesito receta?** Sí, si tu plan incluye medicamento.
- **¿Cuánto peso voy a bajar?** Cada cuerpo es distinto, así que no prometemos un número.
- **¿Qué incluye el precio?** Te lo explicamos completo en la consulta, antes de empezar. ⚠

### Servicios, Equipo, Contacto y otros

- **Servicios:** "Todo lo que hacemos, explicado fácil." / "Elige por dónde empezar. Si quieres ver cada opción y precio, pasa a nuestro menú de reservas."
- **Equipo:** "Hola, somos tu equipo." / "Nos gusta escuchar primero y explicar bien después."
- **Alejandra Torrealba**, esteticista licenciada: "Alejandra cree que cuidarse empieza por sentirse escuchada. Le gusta explicar cada paso y resolver tus dudas sin prisa." ⚠ que lo apruebe
- **Kenamii Larez**, esteticista licenciada: "Kenamii recibe a cada persona con calma y atención a los detalles. Su meta es que te sientas a gusto desde el primer minuto." ⚠ que lo apruebe
- **Contacto:** "¿Hablamos?" / "Escríbenos, llámanos o ven a visitarnos."
- **WhatsApp, mensaje inicial:** "¡Hola! Vi su página y me gustaría saber más sobre [tratamiento]."
- **Error:** "Esta página se tomó un descanso." / [Volver al inicio]
- **Aviso al pie:** "Esta información es general y no reemplaza una consulta médica. Los resultados pueden variar."
- **Privacidad:** "Contamos visitas y toques en botones sin usar cookies. No te pedimos datos de salud aquí. Si reservas o nos escribes, aplican también las políticas de GlossGenius y WhatsApp."

## 9. Textos en inglés

Mismo tono cálido. Es una adaptación, no una traducción literal.

### Home

- **Hero:** "Health first, beauty second." / "Come as you are. We'll listen, walk you through everything and find what feels right for you, together." [Book my visit] [Message us on WhatsApp]
- **Trust strip:** 4.8 ★ on Google · We speak English and Spanish · Campbell Rd, Dallas
- **Treatments:** "What would you like to take care of today?" / "Not sure yet? That's okay. Tell us what's on your mind and we'll point you in the right direction."
- **First visit:** "Getting started is easy" / 1. **Book online.** Pick a day and time that work for you. / 2. **Let's talk.** Tell us what you're hoping for and ask us anything. / 3. **You decide.** We go over options, aftercare and price before we begin.
- **Team:** "Here, we know you by name" / "We want you to feel at home from the moment you walk in." [Meet the team]
- **Testimonials:** "Stories from our people" / "Nobody tells it better than someone who's been here." / Note: *Every experience is personal. Results may vary.*
- **Reviews:** "What people say about us on Google" / 4.8 out of 5 · 48 reviews as of December 21, 2026 [Read the reviews] [Tell us how it went]
- **Closing:** "Your health and beauty are in your hands." / "We're here whenever you're ready." [Book my visit]

**FAQ: "Let's clear things up"**

- **How do I book?** Tap "Book," choose your service and pick a time. Need a hand? Message us on WhatsApp.
- **Can I be seen in English?** Of course. Spanish too. Use whichever feels most comfortable.
- **I'm not sure what to choose. Can you help?** Yes. Tell us what you'd like to achieve and we'll help you pick the right visit.
- **Do you see men?** We do. Everyone is welcome here.
- **Where can I see all the prices?** You'll find starting prices here. The full menu is on our booking page.
- **What if I need to change my appointment?** Let us know as soon as you can. You'll see the full policy when you book.

### Clinical pedicure · consultation from $50, service from $90

> **Your feet take you everywhere. Treat them well.**

- **What it is:** unhurried care for your nails, skin and heels.
- **Who it's for:** you, if you have calluses, dry heels or thick nails, or just want to keep your feet comfortable.
- **Your visit:** we look at your feet, share what we recommend and get to work. You'll leave with tips for home.
- **Before and after:** tell us about any health condition or open wound. Wear comfortable shoes.
- **Is it like a regular pedicure?** Not quite. We focus on caring for your feet more than on polish.
- **Does it hurt?** We want you to be comfortable. If something bothers you, tell us and we'll stop.
- **What if I have diabetes or a wound?** Message us before booking. You may need to see your doctor or podiatrist first.
- **How often should I come?** It depends on your feet and routine. We'll figure it out together.

### Wrinkle relaxers · from $10 per unit

> **A more rested look. Still you.**

- **What it is:** injections that temporarily relax certain muscles and soften expression lines.
- **Who it's for:** you, if you'd like to soften your forehead, frown lines or crow's feet and keep your expressions.
- **Your visit:** a medical evaluation comes first. If it's right for you, we agree on areas and amount before treating.
- **Before and after:** tell us about your medications and if you're pregnant or nursing. You'll get written aftercare and possible side effects.
- **Will I look frozen?** We talk about how much movement you want to keep and plan around that.
- **When will I notice it?** Usually within days, though everyone is different.
- **How long does it last?** It's temporary, typically a few months.
- **How many units will I need?** It depends on the area and your muscles. You'll know the total before we start.

### Dermal fillers · from $350

> **A touch of balance, your way.**

- **What it is:** injections that add volume or definition to areas such as lips, chin or cheeks.
- **Who it's for:** you, if you want a subtle change or more definition, with clear expectations.
- **Your visit:** we begin with a medical evaluation. We go over options, risks and price, and you take your time deciding.
- **Before and after:** swelling or bruising can happen. We'll explain aftercare and the signs that mean you should call right away.
- **Will it look natural?** We start with your features and what you like. We can go little by little.
- **Does it hurt?** You may feel pressure or discomfort. We'll go over your comfort options.
- **How long does it last?** It varies with the product, the area and your body.
- **Can I decide after the consultation?** Absolutely. Take your time.

### Laser hair removal · from $20 per area

> **Less shaving, more time for you.**

- **What it is:** laser sessions that gradually reduce hair growth.
- **Who it's for:** you, if you want to shave less. We check your skin and hair to see if it's a good fit.
- **Your visit:** we talk about your skin, prepare the area and do the session with eye protection.
- **Before and after:** avoid the sun and don't wax beforehand. We'll send you full instructions.
- **How many sessions will I need?** Usually several, because hair grows in stages.
- **Does it hurt?** Many people feel heat or small pinches. We go at your pace.
- **Does it work on every skin tone?** It depends on your skin, your hair and the device. We check first.
- **Will all the hair go away?** The goal is to reduce it. Some people need maintenance.

### Facials · from $100

> **A pause for you and your skin.**

- **What it is:** care that cleanses, hydrates and pampers your face based on what it needs that day.
- **Who it's for:** anyone who wants to care for their skin, first-timers included.
- **Options:** basic $100 · deep pore cleansing $145 · premium $180.
- **Your visit:** we look at your skin, choose the facial together and you relax. You'll leave with a simple routine.
- **Before and after:** tell us about allergies or retinol. Afterwards, always wear sunscreen.
- **It's my first facial. Which one?** The basic is a great start. If you're unsure, message us.
- **Can I come with sensitive skin?** Tell us beforehand and we'll see what suits it.
- **How often should I get one?** It depends on your skin and goals. We'll suggest a realistic rhythm.
- **Can I wear makeup afterwards?** It's best to give your skin a break. We'll tell you how long.

### Weight management · consultation $50, from $125 per week

> **One step at a time, with company.**

- **What it is:** a program with evaluation and follow-up. It may include medication only if a licensed professional prescribes it.
- **Who it's for:** you, if you want support with your wellness, free of judgment. The evaluation decides if it's a fit.
- **Your visit:** we talk about your history, medications and goals. If you can go ahead, you get a plan and check-in dates.
- **Before and after:** bring a list of your medications. We'll explain benefits, risks and possible side effects.
- **Can anyone do it?** No. That's why we look at your health first.
- **Do I need a prescription?** Yes, if your plan includes medication.
- **How much weight will I lose?** Every body is different, so we don't promise a number.
- **What does the price include?** We'll go over all of it at your consultation, before you start.

### Services, Team, Contact and others

- **Services:** "Everything we do, made simple." / "Pick a place to start. For every option and price, head to our booking menu."
- **Team:** "Hi, we're your team." / "We like to listen first and explain things well."
- **Alejandra Torrealba**, Licensed Esthetician: "Alejandra believes self-care starts with feeling heard, and enjoys explaining each step without rushing."
- **Kenamii Larez**, Licensed Esthetician: "Kenamii welcomes everyone with calm and an eye for detail. The goal: that you feel at ease from the first minute."
- **Contact:** "Let's talk." / "Message us, call us or come see us."
- **WhatsApp message:** "Hi! I saw your website and I'd like to know more about [treatment]."
- **Error:** "This page is taking a break." / [Back to home]
- **Footer notice:** "This information is general and doesn't replace a medical consultation. Results may vary."
- **Privacy:** "We count visits and button taps without cookies. We don't ask for health information here. If you book or message us, the GlossGenius and WhatsApp policies also apply."

## 10. Dirección de diseño

**Sensación:** la calidez de una amiga con el orden de una clínica. Mucho aire, fotos reales y dorado en pequeñas dosis.

| Uso | Color |
|---|---|
| Fondo de página | Hueso `#FBFAF7` |
| Fondos suaves | Crema `#F6F2EA` y arena `#EDE7DC` |
| Texto | `#1A1A1A` y suave `#6F6A63` |
| Menú, cierre y pie | Negro `#0D0D0D` |
| Acentos | Oro `#C9A24E` y champagne `#F3E1B4` |
| Botón Reservar | Degradado `#F3E1B4 → #E0C179 → #C9A24E → #A07C2C`, texto `#241B08` |

- **Proporción:** 70% claro, 20% negro, 10% dorado.
- **Letras:** Playfair Display en títulos y Poppins en textos, servidas desde el propio sitio.
- **Tamaños:** título principal de 40 a 50 px en computadora y de 32 a 36 px en celular. Texto de 16 px.
- **Forma:** botones redondeados, tarjetas con esquinas de 16 a 20 px y sombra suave.
- **Espacio:** contenido de hasta 1080 px y 88 px entre secciones en computadora.
- **Movimiento:** suave, de 0.25 s. Se apaga si la persona lo prefiere así en su equipo.
- **Contraste:** el dorado nunca va en texto pequeño sobre fondo claro. El logo dorado va sobre negro.
- **Testimonios:** tarjetas crema con comillas doradas. Sin carrusel automático.
- **Reviews:** bloque negro con la calificación grande en dorado.
- **Preguntas:** líneas finas y texto amplio. Una respuesta se abre con un toque.

**Fotos**

- Alejandra: hay retrato profesional listo. El uniforme muestra el nombre anterior, "Beauty Med Spa".
- Spa: hay fotos de la recepción con el letrero.
- Pedicure clínico: hay muchas fotos por elegir. Las de clientes requieren permiso.
- ⚠ Faltan fotos de Kenamii, toxina y rellenos. Las carpetas de Kenamii y Botox no muestran imágenes.
- Si falta una foto, se usa una del spa. No se generan fotos falsas de resultados ni de personas.

## 11. Reservas, WhatsApp y medición

| Botón | Destino |
|---|---|
| Reservar, general | `https://180gradosmedspa.glossgenius.com/services` |
| Reservar pedicure clínico | `https://180gradosmedspa.glossgenius.com/services?service_token=1000f-80ed5b05-86d1-45e6-8780-0d86bb447008` |
| Evaluación médica (GFE) | `https://180gradosmedspa.glossgenius.com/book?service_token=1000f-f3e09be5-5aba-4c95-bbed-a98bddca5211` |
| WhatsApp | `https://wa.me/12146760390` |
| Llamar | (214) 676-0390 |
| Reviews | `https://share.google/8TgNn9ahotmpx98O8` |

- Toxina, rellenos, láser, faciales y control de peso usan el enlace general hasta tener uno propio.
- ⚠ En GlossGenius el servicio todavía puede llamarse "Quiropodia". Hay que cambiarlo ahí para que coincida.
- Los enlaces se prueban antes de publicar.
- La medición no usa cookies y no guarda nombres, teléfonos ni lo que la persona escribe.
- **Datos visibles:** 17430 Campbell Rd, Suite 108, Dallas, TX 75252. Lunes y martes cerrado · miércoles a viernes 10–7 · sábado 10–6 · domingo 11–4.
- **Redes:** Instagram, TikTok y Facebook, todas como `180gradosmedspa`.

## 12. Google y buscadores

| Página | Título en español | Título en inglés |
|---|---|---|
| Inicio | Med spa en Dallas, TX · 180° Med Spa | Med Spa in Dallas, TX · 180° Med Spa |
| Pedicure clínico | Pedicure clínico en Dallas · 180° Med Spa | Clinical Pedicure in Dallas · 180° Med Spa |
| Toxina | Toxina para líneas de expresión en Dallas | Wrinkle Relaxers in Dallas |
| Rellenos | Rellenos faciales en Dallas | Dermal Fillers in Dallas |
| Láser | Depilación láser en Dallas | Laser Hair Removal in Dallas |
| Faciales | Faciales en Dallas | Facials in Dallas |
| Control de peso | Control de peso en Dallas | Weight Management in Dallas |

- Cada página tiene descripción propia y se conecta con su versión en el otro idioma.
- Los datos del negocio van en formato que Google entiende: nombre, dirección, horario y teléfono.
- No se marcan las reviews como estrellas propias en el código. Google no las muestra para el negocio que se califica a sí mismo.
- La página en inglés de pedicure menciona "medical pedicure" solo si se confirma que el término es correcto. ⚠ Es una búsqueda donde el spa ya aparece.
- El nombre es siempre **180° Med Spa**, igual que en Google.

## 13. Accesibilidad y rendimiento

- Cumple WCAG 2.2 nivel AA: contraste, teclado, foco visible y lector de pantalla.
- Botones de al menos 44 px de alto en celular.
- Las preguntas y el menú funcionan con teclado.
- Cada foto tiene descripción en el idioma de la página.
- Meta de Lighthouse en celular: 90 o más en rendimiento y 95 o más en accesibilidad.
- Portada visible en menos de 2.5 segundos en una conexión móvil normal.
- Fotos convertidas a formato web y sin datos de ubicación.

## 14. Privacidad, permisos y reglas de Texas

Esto no es asesoría legal. El spa debe confirmarlo con su director médico o abogado antes de publicar.

| Tema | Qué confirmar |
|---|---|
| Pedicure clínico | Licencia de quien lo realiza y que "clínico" se pueda usar. En Texas, el pedicure pide licencia de manicurista u operador; la de esteticista sola no basta |
| Toxina y rellenos | Médico responsable, quién evalúa y quién aplica |
| Láser | Registro del local, personal certificado y médico consultor |
| Control de peso | Quién receta, qué producto se usa y qué incluye el precio |
| Faciales avanzados | Quién puede hacer peelings, microneedling y dermaplaning. Por ahora la web muestra solo tres faciales |
| Equipo | Vigencia de licencias y significado de "PA" en el cargo de Kenamii. No se publica hasta aclararlo |

- **Testimonios y fotos:** permiso firmado por persona, con el texto, el nombre visible y el uso autorizado.
- No se cambia el sentido de un testimonio. Si hubo regalo o descuento, se indica.
- Los certificados de cursos no se presentan como licencias médicas.
- Las claves y contraseñas nunca van en GitHub.

## 15. Orden de construcción y pruebas

Cada paso debe pasar su prueba antes de seguir.

| # | Paso | Está listo cuando |
|---|---|---|
| 1 | Base del proyecto | Al ejecutar `npm run build`, el sitio se genera sin errores |
| 2 | Marca | Al abrir el Inicio, se ven los colores, las letras y el logo definidos |
| 3 | Contenidos | Si falta un texto en un idioma, la generación se detiene y dice cuál |
| 4 | Fotos | Cada foto se muestra derecha, liviana y sin ubicación |
| 5 | Menú, pie e idiomas | Al tocar ES/EN, se abre la misma página en el otro idioma |
| 6 | Testimonios, reviews y preguntas | Sin permiso firmado, el testimonio no aparece; cada pregunta abre con teclado |
| 7 | Inicio | Aparecen las 10 secciones; Testimonios solo si hay uno aprobado |
| 8 | Seis tratamientos | Las 12 páginas abren y su botón lleva al enlace correcto |
| 9 | Servicios, Equipo, Contacto, Privacidad y error | Todas abren en ambos idiomas y los datos coinciden |
| 10 | Google | El mapa del sitio lista 22 páginas y cada una tiene título propio |
| 11 | Pruebas finales | `npm test` pasa en celular y computadora, sin fallas graves de accesibilidad |

**Verificación completa:** `npm run check && npm run build && npm test`

## 16. Publicación, riesgos y pendientes

**Cómo se publica**

1. Se comparte un enlace de vista previa.
2. El spa revisa textos, precios y licencias.
3. Se activa el plan de pago de Vercel. La cuenta está en el plan gratuito, pensado para uso personal.
4. Se conecta `180gradosmedspa.com`. ⚠ Falta confirmar que el dominio sea suyo o esté disponible.
5. Se publica y se prueban las reservas en un celular real.

Si algo falla, se vuelve a la versión anterior desde Vercel.

**Riesgos**

| Riesgo | Cómo lo manejamos |
|---|---|
| Publicar un servicio sin su licencia confirmada | Revisar la tabla de la sección 14; esa página puede pasar a borrador sin afectar las demás |
| El nombre cambia en la web y no en GlossGenius | Cambiar ambos el mismo día |
| Testimonios sin permiso | El sitio no los genera |
| Calificación de Google vieja | Se muestra la fecha y se revisa cada mes |

**Lo que necesito del spa**

- [ ] De 3 a 6 testimonios reales con permiso firmado
- [ ] Respuestas de la sección 14
- [ ] Foto de Kenamii y aprobación de las dos biografías
- [ ] Enlaces de GlossGenius para cinco tratamientos (opcional al lanzar)
- [ ] Acceso al dominio nuevo y al anterior, `180beautymedspa.com`
- [ ] Aprobación del plan de Vercel

**Estado:** nada se ha construido. La construcción empieza cuando apruebes este plano.
