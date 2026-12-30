// Animaciones al bajar. Sin JavaScript o con movimiento reducido, todo se ve desde el inicio.
export function animar() {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fin = new AbortController();
  const opciones = { passive: true, signal: fin.signal };

  const boton = document.querySelector("[data-pausa]");
  boton?.addEventListener("click", () => {
    boton.setAttribute("aria-pressed", String(boton.parentElement.classList.toggle("pausada")));
  }, opciones);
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
      palabras.forEach((p, i) => { p.style.opacity = String(Math.min(1, Math.max(0.16, avance * (palabras.length + 4) - i))); });
    };
    addEventListener("scroll", () => { pedido ||= requestAnimationFrame(pintar); }, opciones);
    addEventListener("resize", pintar, opciones);
    pintar();
  }

  return () => { fin.abort(); vista.disconnect(); };
}
