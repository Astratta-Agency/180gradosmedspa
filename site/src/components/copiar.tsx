"use client";

import { useState } from "react";

export function Copiar({ mensaje, texto, listo }: { mensaje: string; texto: string; listo: string }) {
  const [ok, setOk] = useState(false);
  const copiar = async () => {
    try { await navigator.clipboard.writeText(mensaje); setOk(true); } catch { setOk(false); }
  };
  return <div className="mt-5 flex items-center gap-4"><button type="button" onClick={copiar} className="boton oro cursor-pointer">{texto}</button><span role="status" className="text-suave">{ok && listo}</span></div>;
}
