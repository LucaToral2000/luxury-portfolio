import MotlleImage from "@/components/motlle/MotlleImage";
import { images } from "@/content/motlle/images";
import type { MotlleDictionary } from "@/content/motlle/types";

/**
 * 02 — Proceso. Cuatro fases unidas por una línea de cota: horizontal en escritorio (con un tope por fase),
 * vertical en móvil y tablet. Solo las fases 02 y 03 llevan foto, así las columnas no son todas iguales.
 */
export default function Process({ index, d }: { index: string; d: MotlleDictionary }) {
  const { process: p } = d;
  return (
    <section id="process" aria-labelledby="process-title" className="m-wrap py-24 md:py-32 lg:py-40">
      <div className="flex items-center gap-4">
        <p className="m-label shrink-0">
          {index} — {p.label}
        </p>
        <span aria-hidden className="h-px flex-1 bg-[var(--m-line)]" />
      </div>

      <div className="m-grid mt-8 gap-y-6 md:mt-10 lg:items-end">
        <h2 id="process-title" className="m-h2 col-span-4 md:col-span-7 lg:col-span-6">
          {p.title}
        </h2>
        <p className="m-body col-span-4 text-ink/75 md:col-span-8 lg:col-span-4 lg:col-start-9">{p.intro}</p>
      </div>

      <ol
        className="relative mt-14 md:mt-20 lg:mt-24 lg:grid lg:grid-cols-4 lg:grid-rows-[auto_auto_auto] lg:gap-x-[var(--m-gutter)]
          lg:before:absolute lg:before:inset-x-0 lg:before:top-0 lg:before:h-px lg:before:bg-moss
          lg:after:absolute lg:after:right-0 lg:after:top-[-3px] lg:after:h-[7px] lg:after:w-px lg:after:bg-moss"
      >
        {p.stages.map((stage, i) => {
          const slot = stage.image ? images[stage.image] : undefined;
          const n = String(i + 1).padStart(2, "0");
          return (
            <li
              key={stage.title}
              className="relative border-l border-moss pb-12 pl-6 last:pb-0 md:grid md:grid-cols-12 md:gap-x-[var(--m-gutter)] md:pl-8
                lg:row-span-3 lg:grid lg:grid-cols-1 lg:grid-rows-subgrid lg:border-l-0 lg:pb-0 lg:pl-0 lg:pt-10"
            >
              {/* Tope de la cota: horizontal en la línea vertical (móvil/tablet), vertical en la horizontal (escritorio) */}
              <span
                aria-hidden
                className="absolute left-[-4px] top-0 h-px w-[7px] bg-moss lg:left-0 lg:top-[-3px] lg:h-[7px] lg:w-px"
              />
              <div className="md:col-span-5 lg:col-span-full">
                <p aria-hidden className="font-[family-name:var(--font-display)] text-[3.25rem] leading-none text-ink lg:text-[4rem]">
                  {n}
                </p>
                <h3 className="m-h3 mt-4 lg:mt-6">{stage.title}</h3>
              </div>
              {/* En escritorio este bloque se "disuelve" (contents) para que texto y foto se alineen entre fases (subgrid) */}
              <div className="mt-3 md:col-span-7 md:mt-0 lg:contents">
                <p className="m-body text-ink/75 md:pt-1 lg:mt-3 lg:pt-0">{stage.text}</p>
                {slot && (
                  <figure className={`mt-8 lg:mt-10 lg:self-start ${slot.ratio === "4:5" ? "max-w-[16rem] md:max-w-[22rem] lg:max-w-none" : "max-w-[30rem] lg:max-w-none"}`}>
                    <MotlleImage
                      slot={slot}
                      alt={d.alt[slot.id]}
                      pendingLabel={d.ui.imagePending}
                      sizes="(min-width: 1024px) 24vw, (min-width: 768px) 50vw, 90vw"
                    />
                    {stage.caption && <figcaption className="m-label mt-3">{stage.caption}</figcaption>}
                  </figure>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
