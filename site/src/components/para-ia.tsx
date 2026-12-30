import Link from "next/link";
import { forAi } from "@/content/for-ai";
import type { Idioma } from "@/content/tratamientos";
import { Copiar } from "./copiar";

const Lista = ({ items }: { items: string[] }) => <ul className="grid list-disc gap-2.5 pl-5 marker:text-bronce">{items.map((i) => <li key={i} className="max-w-[64ch]">{i}</li>)}</ul>;

export function ParaIa({ idioma }: { idioma: Idioma }) {
  const c = forAi[idioma];
  const h2 = "!text-[1.75rem] mb-4";
  return (
    <div className="caja grid gap-x-16 py-12 lg:grid-cols-[minmax(0,1fr)_350px] lg:grid-rows-[auto_1fr] lg:py-20">
      <div>
        <h1 className="!text-[clamp(2.2rem,4.6vw,3.6rem)]">{c.h1}</h1>
        <p className="mt-4 font-serif text-2xl text-bronce">{c.sub}</p>
        <p className="mt-5 max-w-[60ch] text-lg">{c.intro}</p>
      </div>
      <aside className="oscuro mt-10 self-start rounded-[32px] bg-negro p-8 text-hueso lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <h2 className="mb-5 !text-[1.75rem] text-champagne">{c.h_card}</h2>
        <dl className="grid gap-3.5">{c.card.map(([a, b]) => <div key={a}><dt className="text-sm text-humo">{a}</dt><dd>{b.split("<br>").map((l) => <span key={l} className="block">{l}</span>)}</dd></div>)}</dl>
        <ul className="mt-5 border-t border-white/20">{c.links.map(([a, u]) => <li key={u} className="border-b border-white/20"><a href={u} className="enlace text-champagne">{a}</a></li>)}</ul>
        <p className="mt-4 text-sm text-humo">{c.upd}</p>
      </aside>
      <div className="grid min-w-0 content-start gap-14 pt-14">
        <section><h2 className={h2}>{c.h_what}</h2><p className="max-w-[64ch]">{c.what}</p></section>
        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-3xl bg-crema p-7"><h2 className="mb-4 !text-2xl">{c.h_yes}</h2><Lista items={c.yes} /></section>
          <section className="rounded-3xl border border-borde p-7"><h2 className="mb-4 !text-2xl">{c.h_no}</h2><Lista items={c.no} /></section>
        </div>
        <section>
          <h2 className={h2}>{c.h_tr}</h2>
          <table className="w-full text-left">
            <thead className="max-md:sr-only"><tr className="border-b border-borde text-suave">{c.th.map((h) => <th key={h} scope="col" className="pb-3 pr-4 font-normal">{h}</th>)}</tr></thead>
            <tbody>{c.tr.map(([n, q, p, r]) => (
              <tr key={r} className="border-b border-borde align-top max-md:block max-md:py-4">
                <th scope="row" className="font-medium max-md:block md:w-[30%] md:py-4 md:pr-4"><Link href={r} className="enlace">{n}</Link></th>
                <td className="max-md:block md:py-4 md:pr-4">{q}</td><td className="font-medium max-md:block md:w-[28%] md:py-4">{p}</td>
              </tr>))}</tbody>
          </table>
          <p className="mt-4 max-w-[64ch] text-suave">{c.trn}</p>
        </section>
        <section><h2 className={h2}>{c.h_book}</h2><ol className="grid list-decimal gap-2.5 pl-5 marker:font-medium marker:text-bronce">{c.steps.map((s) => <li key={s} className="max-w-[64ch]">{s}</li>)}</ol></section>
        <section><h2 className={h2}>{c.h_care}</h2><Lista items={c.care} /></section>
        <section><h2 className={h2}>{c.h_msg}</h2><blockquote className="rounded-[4px_28px_28px_28px] bg-arena p-7 text-lg">{c.msg}</blockquote><Copiar mensaje={c.msg} texto={c.copy} listo={c.copied} /></section>
        <section className="border-t border-borde pt-10"><h2 className="!text-2xl">{c.h_hum}</h2><p className="mt-2 max-w-[60ch]">{c.hum}</p><div className="mt-3 flex flex-wrap gap-x-6"><Link href={idioma === "es" ? "/" : "/en"} className="enlace">{c.hb[0]}</Link><a href={c.links[1][1]} className="enlace">{c.hb[1]}</a></div></section>
      </div>
    </div>
  );
}
