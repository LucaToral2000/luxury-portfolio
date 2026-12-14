import Image from "next/image";
import OfferTabs from "@/components/OfferTabs";
import Reveal from "@/components/Reveal";
import JewelleryViewerDemo from "@/components/viewer/JewelleryViewerDemo";
import ringTwist from "@/assets/images/luxury-1-main.webp";
import { getDict } from "@/lib/i18n";

/**
 * Ofertas (en el sitio de la antigua "Launching your first collection?"): dos ofertas en pestañas, en el mismo espacio.
 *  01 · Launch your collection: render de una pieza de Luca de fondo, con el texto encima.
 *  02 · Interactive 3D: texto + hueco del visor (components/viewer/JewelleryViewerDemo.tsx), del mismo tamaño que el
 *       visor de la portada. De momento en gris: Luca cambiará escena y layout.
 * Los dos paneles comparten celda (components/OfferTabs.tsx): la sección mide lo mismo con cualquiera de las dos.
 */

const CTA =
  "inline-flex min-h-12 items-center gap-2 rounded-full border border-white/30 px-7 text-[0.95rem] text-ivory transition-colors duration-500 hover:border-ivory hover:bg-ivory hover:text-black focus-visible:border-ivory";

function Eyebrow({ label }: { label: string }) {
  return <p className="mb-5 text-sm uppercase tracking-[0.14em] text-neutral-400">{label}</p>;
}

const H = "text-balance text-[clamp(2.4rem,4.6vw,4rem)] font-extralight leading-[1] tracking-tight";

export default function Emerging() {
  const { emerging } = getDict();
  const { collection: c, viewer: v } = emerging;

  // 01 · Launch your collection: la imagen ocupa todo el panel (que mide lo mismo que el del visor)
  const collection = (
    <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-black lg:min-h-[34rem]">
      {/* La foto es el fondo: arriba en móvil, a la derecha desde lg, fundida a negro hacia el texto */}
      <div className="absolute inset-x-0 top-0 h-[22rem] sm:h-[28rem] lg:inset-y-0 lg:left-auto lg:right-0 lg:h-full lg:w-[64%]">
        <Image
          src={ringTwist}
          alt={c.imageAlt}
          fill
          sizes="(min-width: 1024px) 64vw, 100vw"
          placeholder="blur"
          className="object-cover object-[50%_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#000_0%,rgba(0,0,0,0.55)_35%,transparent_70%)] lg:bg-[linear-gradient(90deg,#000_0%,rgba(0,0,0,0.6)_22%,transparent_55%)]" />
      </div>
      <div className="relative flex h-full flex-col px-7 pb-8 pt-[15rem] sm:px-10 sm:pb-10 sm:pt-[22rem] lg:max-w-[38rem] lg:justify-center lg:p-14">
        <Eyebrow label={c.eyebrow} />
        <h2 className={`${H} mb-6`}>{c.title}</h2>
        <p className="max-w-[46ch] text-lg leading-relaxed text-neutral-200">{c.text}</p>
        <p className="mt-4 max-w-[46ch] leading-relaxed text-neutral-300">{c.note}</p>
        <ul className="mt-7 grid max-w-[32rem] gap-x-8 sm:grid-cols-2">
          {c.capabilities.map((cap) => (
            <li key={cap} className="border-t border-white/15 py-3 text-[0.95rem] text-neutral-100">
              {cap}
            </li>
          ))}
        </ul>
        <a href="#contact" data-track="cta_collection" className={`${CTA} mt-8 self-start`}>
          {c.cta}
          <span aria-hidden>↗</span>
        </a>
      </div>
    </div>
  );

  // 02 · Interactive 3D: texto arriba y el visor debajo, centrado y del mismo tamaño que el de la portada
  const viewer = (
    <div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <Eyebrow label={v.eyebrow} />
          <h2 className={H}>{v.title}</h2>
        </div>
        <div className="lg:pt-10">
          <p className="max-w-[52ch] text-lg leading-relaxed text-neutral-300">{v.text}</p>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-neutral-400">{v.note}</p>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-neutral-200">{v.send}</p>
          <a href="#contact" data-track="cta_viewer" className={`${CTA} mt-7`}>
            {v.cta}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      {/* Márgenes negativos = mismo padding lateral que la portada, para que el hueco mida exactamente lo mismo que su visor */}
      <div className="-mx-1 mt-10 sm:-mx-2 md:-mx-4 md:mt-12 lg:-mx-8">
        <JewelleryViewerDemo />
      </div>
    </div>
  );

  return (
    <section id="offers" className="relative z-10 overflow-hidden border-t border-white/10 px-5 py-20 sm:px-8 md:px-12 md:py-24 lg:px-20">
      <Reveal className="relative mx-auto max-w-[1500px]">
        <OfferTabs
          label={emerging.tabsLabel}
          tabs={[
            { id: "collection", n: "01", label: c.tab },
            { id: "viewer", n: "02", label: v.tab },
          ]}
          panels={[collection, viewer]}
        />
      </Reveal>
    </section>
  );
}
