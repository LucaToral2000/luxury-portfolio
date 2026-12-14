import MotlleImage from "@/components/motlle/MotlleImage";
import { images } from "@/content/motlle/images";
import type { MotlleDictionary } from "@/content/motlle/types";

/**
 * 04 — Studio. La única sección oscura (ink): cambia el ritmo de la página y separa "qué hacemos" de
 * "quién lo hace". Texto corto a la derecha, una foto del taller a la izquierda.
 * Las pruebas (cifras, experiencia) solo se pintan las que Luca haya aprobado (sin nombrar a Luca ni marcas: decisión 08-12-2026) (approved: true en en.ts/es.ts).
 */
export default function Studio({ index, d }: { index: string; d: MotlleDictionary }) {
  const t = d.studio;
  const slot = images.studioWorkshop;
  const proofs = t.proofs.filter((p) => p.approved);
  return (
    <section id="studio" aria-labelledby="studio-title" className="m-dark bg-ink text-bone">
      <div className="m-wrap py-24 md:py-32 lg:py-40">
        <div className="flex items-center gap-4">
          <p className="m-label shrink-0">
            {index} — {t.label}
          </p>
          <span aria-hidden className="h-px flex-1 bg-bone/15" />
        </div>

        <div className="m-grid mt-8 gap-y-12 md:mt-10">
          <h2 id="studio-title" className="m-h2 col-span-4 md:col-span-8 lg:col-span-6">
            {t.title}
          </h2>

          <figure className="col-span-4 md:col-span-5 md:row-start-2 lg:col-span-5">
            <MotlleImage
              slot={slot}
              alt={d.alt[slot.id]}
              pendingLabel={d.ui.imagePending}
              sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            />
          </figure>

          <div className="col-span-4 md:col-span-7 md:col-start-6 md:row-start-2 lg:col-span-5 lg:col-start-8">
            <p className="m-lead max-w-[30ch]">{t.lead}</p>
            {t.paragraphs.map((p) => (
              <p key={p} className="m-body mt-5 text-bone/70">
                {p}
              </p>
            ))}

            {proofs.length > 0 && (
              <ul className="mt-10 border-t border-bone/15">
                {proofs.map((p) => (
                  <li key={p.text} className="flex gap-4 border-b border-bone/15 py-3 text-[0.9375rem]">
                    <span aria-hidden className="mt-[0.6em] h-px w-3 shrink-0 bg-copper" />
                    <span>{p.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
