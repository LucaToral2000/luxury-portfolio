import AmbientVideo from "@/components/AmbientVideo";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import Media from "@/components/Media";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import WorkGallery from "@/components/WorkGallery";
import { getWorkMedia } from "@/content/work-media";
import { getDict } from "@/lib/i18n";
import type { WorkProject } from "@/content/types";
import poster from "@/assets/images/hero-ambient-poster.webp";

// "Examples of my work": muestra, no "lo mejor". Doce proyectos reales en una sola rejilla; cada tarjeta es una pequeña
// galería (portada + recursos que se descubren al pasar el ratón, con el teclado o tocando en móvil).
// Textos en content/en.ts y es.ts → work.projects; medios en content/work-media.ts.
// Título a la izquierda (fijo al hacer scroll) y rejilla de 3 columnas a la derecha.
// Fondo: taller de joyería en penumbra, muy oscurecido (_source/hero/VIDEO-LICENSE.md; intercambiado con el hero el 15-12-2026).
const GRID = "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-5 md:gap-y-9";

export default function Work() {
  const { work, lang } = getDict();

  const card = (p: WorkProject, i: number) => {
    const media = getWorkMedia(p.id, lang);
    return (
      <Reveal as="li" key={p.id} delay={(i % 3) * 120}>
        <Media className="aspect-[4/5] rounded-2xl bg-neutral-900 md:rounded-3xl" delay={(i % 3) * 120 + 80}>
          {media.length ? (
            <WorkGallery
              media={media}
              label={`${work.galleryLabel}: ${p.title}`}
              next={work.next}
              tapHint={i === 0 ? work.tapHint : undefined}
            />
          ) : (
            <ImagePlaceholder hint={p.title} />
          )}
        </Media>
        {p.title && <h3 className="mt-3 text-sm font-light tracking-wide text-neutral-200">{p.title}</h3>}
      </Reveal>
    );
  };

  return (
    <section id="work" className="relative z-10 overflow-clip border-t border-white/10 px-5 py-20 sm:px-8 md:px-20 md:py-28">
      <AmbientVideo src="/video/hero/hero-ambient.mp4" poster={poster} className="opacity-45 saturate-[0.8] md:opacity-55" />
      {/* Negro arriba/abajo para fundir con las secciones vecinas y velo general para que las tarjetas manden */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0.7)_12%,rgba(0,0,0,0.72)_88%,#000_100%)]"
      />
      <div className="relative mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[minmax(260px,0.34fr)_1fr] lg:gap-16">
        <Reveal className="flex flex-col gap-6 lg:sticky lg:top-32 lg:self-start">
          <SplitText as="h2" className="text-[clamp(2.4rem,4.4vw,4rem)] font-extralight leading-[1]" text={work.title} />
          <p className="max-w-[560px] text-lg leading-relaxed text-neutral-400">{work.text}</p>
        </Reveal>

        <ul className={GRID}>{work.projects.map((p, i) => card(p, i))}</ul>
      </div>
    </section>
  );
}
