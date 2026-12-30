// Arma una copia del sitio para revisarla en privado, sin publicarlo.
// Uso: con el sitio corriendo, node scripts/vista-previa.mjs http://localhost:3000 carpeta-de-salida
import { mkdir, readFile, writeFile } from "node:fs/promises";

const [base, salida] = process.argv.slice(2);
const baja = async (u) => {
  const r = await fetch(new URL(u, base), { headers: { Accept: "image/webp" } });
  if (!r.ok) throw new Error(`${r.status} ${u}`);
  return r;
};
const nombre = (ruta) => {
  const [r, ancla] = ruta.split("#");
  return "#" + (r === "/" ? "es" : r.slice(1).replaceAll("/", "-")) + (ancla ? `--${ancla}` : "");
};

await mkdir(salida, { recursive: true });
const archivos = new Map();
const guarda = async (url, archivo) => {
  if (archivos.has(url)) return archivos.get(url);
  archivos.set(url, archivo);
  await writeFile(`${salida}/${archivo}`, Buffer.from(await (await baja(url)).arrayBuffer()));
  return archivo;
};

const mapa = await (await baja("/sitemap.xml")).text();
const rutas = [...new Set([...mapa.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname))];
const paginas = {};
const animar = (await readFile(new URL("../src/lib/animar.js", import.meta.url), "utf8")).replace("export ", "");
let css = "";
let clases = "";

for (const ruta of rutas) {
  const html = await (await baja(ruta)).text();
  clases ||= html.match(/<html[^>]*class="([^"]*)"/)[1];
  if (!css) {
    for (const [, u] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) {
      let hoja = await (await baja(u)).text();
      for (const [todo, f] of hoja.matchAll(/url\(["']?([^"')]+\.woff2)["']?\)/g)) {
        hoja = hoja.replaceAll(todo, `url(${await guarda(new URL(f, new URL(u, base)).pathname, f.split("/").pop())})`);
      }
      css += hoja;
    }
  }
  let cuerpo = html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1].replace(/<script[\s\S]*?<\/script>/g, "").replace(/ srcSet="[^"]*"/gi, "");
  for (const [todo, u] of cuerpo.matchAll(/src="(\/_next\/image[^"]+)"/g)) {
    const url = new URL(u.replaceAll("&amp;", "&"), base);
    const original = url.searchParams.get("url");
    if (Number(url.searchParams.get("w")) > 1200) url.searchParams.set("w", "1200");
    cuerpo = cuerpo.replaceAll(todo, `src="${await guarda(url.pathname + url.search, `${original.split("/").pop().split(".")[0]}-${url.searchParams.get("w")}.webp`)}"`);
  }
  cuerpo = cuerpo.replace(/href="#(?!contenido)([^"]+)"/g, (_, x) => `href="${nombre(ruta)}--${x}"`);
  cuerpo = cuerpo.replace(/href="(\/[^"]*)"/g, (_, r) => `href="${nombre(r)}"`);
  paginas[nombre(ruta).slice(1)] = { lang: ruta === "/en" || ruta.startsWith("/en/") ? "en" : "es", cuerpo };
}

await writeFile(`${salida}/sitio.css`, css);
await writeFile(`${salida}/paginas.json`, JSON.stringify(paginas));
await writeFile(`${salida}/index.html`, `<!DOCTYPE html>
<html lang="es" class="${clases}">
<head>
<meta charset="utf-8">
<title>180° Med Spa · Vista previa</title>
<meta name="claude:search" content="Vista previa privada del sitio web de 180° Med Spa, en español e inglés. Permite recorrer las páginas de tratamientos, nosotros, contacto, privacidad y la página para IA. Diseño negro, hueso y dorado con fotos del spa.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="sitio.css">
</head>
<body>
<div id="sitio">${paginas.es.cuerpo}</div>
<script>
${animar.replaceAll("\\", "\\\\")}
const sitio = document.getElementById("sitio");
const paginas = fetch("paginas.json").then((r) => r.json());
let actual = "es";
let limpiar = animar();
async function ver() {
  const [id, ancla] = (location.hash.slice(1) || "es").split("--");
  const p = (await paginas)[id];
  if (!p) return;
  if (id !== actual) { limpiar(); sitio.innerHTML = p.cuerpo; document.documentElement.lang = p.lang; actual = id; scrollTo(0, 0); limpiar = animar(); }
  if (ancla) document.getElementById(ancla)?.scrollIntoView();
}
addEventListener("hashchange", ver);
ver();
const cierra = () => document.querySelectorAll("header [aria-controls]").forEach((b) => { b.setAttribute("aria-expanded", "false"); document.getElementById(b.getAttribute("aria-controls")).hidden = true; });
addEventListener("keydown", (e) => { if (e.key === "Escape") cierra(); });
addEventListener("click", (e) => {
  const b = e.target.closest("[aria-controls]");
  if (b) { const abrir = b.getAttribute("aria-expanded") !== "true"; cierra(); b.setAttribute("aria-expanded", abrir); document.getElementById(b.getAttribute("aria-controls")).hidden = !abrir; return; }
  if (!e.target.closest("#menu-celular, #sub-servicios") || e.target.closest("a")) cierra();
  const saltar = e.target.closest('a[href="#contenido"]');
  if (saltar) { e.preventDefault(); document.getElementById("contenido").focus(); return; }
  const copiar = e.target.closest("main button:not([data-pausa], [data-mover])");
  if (copiar) navigator.clipboard.writeText(document.querySelector("main blockquote").textContent).then(() => { copiar.nextElementSibling.textContent = document.documentElement.lang === "es" ? "Copiado" : "Copied"; }, () => {});
});
</script>
</body>
</html>
`);
console.log(rutas.length, "páginas,", archivos.size, "archivos");
