"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import logo from "@/fotos/logo-180.png";

type Enlace = { texto: string; href: string };
type Props = {
  inicio: string; reservar: Enlace; otro: Enlace & { lang: string };
  servicios: Enlace[]; enlaces: Enlace[];
  t: { servicios: string; menu: string; cerrar: string; principal: string };
};

export function Encabezado({ inicio, reservar, otro, servicios, enlaces, t }: Props) {
  const [sub, setSub] = useState(false);
  const [menu, setMenu] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const botonSub = useRef<HTMLButtonElement>(null);
  const botonMenu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!sub && !menu) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (sub ? botonSub : botonMenu).current?.focus();
      setSub(false);
      setMenu(false);
    };
    const fuera = (e: PointerEvent) => {
      if (!caja.current?.contains(e.target as Node)) setSub(false);
    };
    document.addEventListener("keydown", tecla);
    document.addEventListener("pointerdown", fuera);
    return () => {
      document.removeEventListener("keydown", tecla);
      document.removeEventListener("pointerdown", fuera);
    };
  }, [sub, menu]);

  const cerrar = () => { setSub(false); setMenu(false); };

  return (
    <header className="oscuro sticky top-0 z-30 bg-negro text-hueso">
      <div className="caja flex min-h-[76px] items-center justify-between gap-4 lg:grid lg:min-h-[92px] lg:grid-cols-[1fr_auto_1fr]">
        <nav aria-label={t.principal} className="hidden items-center gap-5 lg:flex xl:gap-7">
          <div ref={caja} className="relative">
            <button ref={botonSub} type="button" aria-expanded={sub} aria-controls="sub-servicios" onClick={() => setSub(!sub)} className="flex min-h-11 cursor-pointer items-center gap-2 hover:text-champagne">
              {t.servicios}
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true" className={`transition-transform duration-200 ${sub ? "rotate-180" : ""}`}><path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" /></svg>
            </button>
            <ul id="sub-servicios" hidden={!sub} className="absolute left-0 top-full w-72 rounded-3xl border border-white/15 bg-negro p-3 shadow-2xl">
              {servicios.map((s) => (
                <li key={s.href}><Link href={s.href} onClick={cerrar} className="flex min-h-11 items-center rounded-2xl px-4 hover:bg-white/10 hover:text-champagne">{s.texto}</Link></li>
              ))}
            </ul>
          </div>
          {enlaces.map((e) => <Link key={e.href} href={e.href} className="flex min-h-11 items-center hover:text-champagne">{e.texto}</Link>)}
        </nav>

        <Link href={inicio} className="flex min-h-11 shrink-0 items-center"><Image src={logo} alt="180° Med Spa" sizes="184px" preload className="h-auto w-[128px] lg:w-[156px] xl:w-[184px]" /></Link>

        <div className="flex items-center gap-3 lg:justify-end lg:gap-6">
          <a href={otro.href} lang={otro.lang} hrefLang={otro.lang} className="hidden min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-champagne lg:flex">{otro.texto}</a>
          <a href={reservar.href} className="boton oro !min-h-[46px] !px-6">{reservar.texto}</a>
          <button ref={botonMenu} type="button" aria-expanded={menu} aria-controls="menu-celular" aria-label={menu ? t.cerrar : t.menu} onClick={() => setMenu(!menu)} className="grid size-[46px] cursor-pointer place-items-center rounded-full border border-champagne/50 text-champagne lg:hidden">
            <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true" stroke="currentColor" strokeWidth="1.6">{menu ? <path d="M3 0l12 12M15 0L3 12" /> : <path d="M0 2h18M0 10h18" />}</svg>
          </button>
        </div>
      </div>

      <nav id="menu-celular" aria-label={t.principal} hidden={!menu} className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-t border-white/15 bg-negro pb-28 lg:!hidden">
        <ul className="caja pt-3">
          {servicios.map((s) => <li key={s.href}><Link href={s.href} onClick={cerrar} className="flex min-h-[52px] items-center border-b border-white/10 font-serif text-xl">{s.texto}</Link></li>)}
          {enlaces.map((e) => <li key={e.href}><Link href={e.href} onClick={cerrar} className="flex min-h-12 items-center">{e.texto}</Link></li>)}
          <li><a href={otro.href} lang={otro.lang} hrefLang={otro.lang} className="flex min-h-12 items-center text-champagne underline underline-offset-4">{otro.texto}</a></li>
        </ul>
      </nav>
    </header>
  );
}
