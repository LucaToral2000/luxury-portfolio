import CtaLink from "@/components/motlle/CtaLink";
import MotlleImage from "@/components/motlle/MotlleImage";
import { images } from "@/content/motlle/images";
import type { MotlleDictionary } from "@/content/motlle/types";

/**
 * 01 — Hero. Titular grande a casi todo el ancho; debajo, la foto principal (8 columnas) y, a su derecha,
 * la frase clave, el texto y la cita. En móvil y tablet el texto y el botón van antes de la foto.
 */
export default function Hero({ d }: { d: MotlleDictionary }) {
  const { hero } = d;
  const slot = images.heroMain;
  return (
    <section aria-labelledby="hero-title" className="m-wrap pb-20 pt-8 md:pb-28 md:pt-12 lg:pt-14">
      <div className="flex items-center gap-4">
        <p className="m-label shrink-0">{hero.eyebrow}</p>
        <span aria-hidden className="h-px flex-1 bg-[var(--m-line)]" />
      </div>

      <h1 id="hero-title" className="m-display mt-6 max-w-[15ch] md:mt-8 md:max-w-none">
        {hero.title}
      </h1>

      <div className="m-grid mt-10 md:mt-14 lg:mt-20">
        <div className="col-span-4 md:col-span-8 lg:order-2 lg:col-span-4 lg:col-start-9 lg:flex lg:flex-col">
          <p className="m-lead">{hero.lead}</p>
          <p className="m-body mt-4 text-ink/75">{hero.text}</p>
          <div className="mt-8 lg:mt-10">
            <CtaLink label={hero.cta} className="w-full sm:w-auto" />
          </div>
          <p className="m-label mt-6 lg:mt-auto lg:pt-10">{hero.location}</p>
        </div>

        <figure className="col-span-4 mt-14 md:col-span-12 md:mt-16 lg:order-1 lg:col-span-8 lg:mt-0">
          {/* Cota: la única referencia de plano técnico del hero */}
          <div aria-hidden className="m-dim mb-3" />
          <div className="aspect-[4/3] md:aspect-video">
            <MotlleImage
              slot={slot}
              alt={d.alt[slot.id]}
              pendingLabel={d.ui.imagePending}
              sizes="(min-width: 1024px) 66vw, 100vw"
              priority
              fill
            />
          </div>
          <figcaption className="m-label mt-3">{hero.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
