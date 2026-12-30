// Animaciones al bajar. Sin JavaScript o con movimiento reducido, todo se ve desde el inicio.
export function animar() {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fin = new AbortController();
  const opciones = { passive: true, signal: fin.signal };

  const boton = document.querySelector("[data-pausa]");
  boton?.addEventListener("click", () => {
    boton.setAttribute("aria-pressed", String(boton.parentElement.classList.toggle("pausada")));
  }, opciones);
  document.querySelector("[data-cerrar-ia]")?.addEventListener("click", () => {
    document.documentElement.dataset.sinIa = "";
    try { localStorage.setItem("sin-ia", "1"); } catch {}
  }, opciones);
  const subir = document.querySelector("[data-subir]");
  if (subir) {
    const mostrar = () => subir.classList.toggle("visible", scrollY > innerHeight);
    subir.addEventListener("click", () => {
      document.getElementById("contenido").focus({ preventScroll: true });
      scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" });
    }, opciones);
    addEventListener("scroll", mostrar, opciones);
    mostrar();
  }
  for (const carrusel of document.querySelectorAll("[data-carrusel]")) {
    const pista = carrusel.querySelector("[data-pista]");
    const flechas = carrusel.querySelectorAll("[data-mover]");
    const marcar = () => {
      const resto = pista.scrollWidth - pista.clientWidth - pista.scrollLeft;
      flechas.forEach((f) => f.setAttribute("aria-disabled", String(f.dataset.mover < 0 ? pista.scrollLeft < 4 : resto < 4)));
    };
    flechas.forEach((f) => f.addEventListener("click", () => {
      const paso = pista.children[1].offsetLeft - pista.children[0].offsetLeft;
      pista.scrollBy({ left: paso * f.dataset.mover, behavior: quieto ? "auto" : "smooth" });
    }, opciones));
    pista.addEventListener("scroll", marcar, opciones);
    addEventListener("resize", marcar, opciones);
    marcar();
  }
  if (quieto) return () => fin.abort();

  const vista = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.remove("espera");
      vista.unobserve(e.target);
    }
  }, { rootMargin: "0px 60px -8% 60px" });
  for (const el of document.querySelectorAll("[data-a]")) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add("espera");
    vista.observe(el);
  }

  const lectura = document.querySelector("[data-lectura]");
  if (lectura) {
    const palabras = [...lectura.querySelectorAll("[data-palabra]")];
    let pedido = 0;
    const pintar = () => {
      pedido = 0;
      const { top, height } = lectura.getBoundingClientRect();
      const avance = (innerHeight * 0.35 - top) / (height - innerHeight * 0.75);
      const onda = 9;
      palabras.forEach((p, i) => { p.style.setProperty("--luz", Math.min(1, Math.max(0.16, (avance * (palabras.length + onda) - i) / onda)).toFixed(3)); });
    };
    addEventListener("scroll", () => { pedido ||= requestAnimationFrame(pintar); }, opciones);
    addEventListener("resize", pintar, opciones);
    pintar();
  }

  return () => { fin.abort(); vista.disconnect(); };
}
