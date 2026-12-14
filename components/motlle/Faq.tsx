import type { MotlleDictionary } from "@/content/motlle/types";

/**
 * 05 — FAQ. Acordeón nativo (<details>/<summary>): accesible y usable con teclado sin JavaScript.
 * El indicador es una cruz de dos líneas que pasa a menos al abrir; no hay iconos.
 */
export default function Faq({ index, d }: { index: string; d: MotlleDictionary }) {
  const t = d.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="m-wrap py-24 md:py-32 lg:py-40">
      <div className="flex items-center gap-4">
        <p className="m-label shrink-0">
          {index} — {t.label}
        </p>
        <span aria-hidden className="h-px flex-1 bg-[var(--m-line)]" />
      </div>

      <div className="m-grid mt-8 gap-y-12 md:mt-10">
        <h2 id="faq-title" className="m-h2 col-span-4 md:col-span-8 lg:col-span-4">
          {t.title}
        </h2>

        <div className="col-span-4 border-t border-[var(--m-line-strong)] md:col-span-12 lg:col-span-7 lg:col-start-6">
          {t.items.map((item, i) => (
            <details key={item.q} className="m-faq group border-b border-[var(--m-line-strong)]">
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-5 py-5 md:gap-8 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="m-label w-6 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="m-h3 flex-1">{item.q}</span>
                <span aria-hidden className="relative size-3 shrink-0">
                  <span className="absolute left-0 top-1/2 h-px w-3 bg-ink" />
                  <span className="absolute left-1/2 top-0 h-3 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="m-body pb-7 pl-11 pr-8 text-ink/75 md:pl-14">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
