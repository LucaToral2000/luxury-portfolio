import AmbientVideo from "@/components/AmbientVideo";
import heroAmbientPoster from "@/assets/images/work-ambient-poster.webp";
import Image, { getImageProps } from "next/image";
import viewerPosterWide from "@/assets/images/hero-viewer-wide.webp";
import viewerPoster from "@/assets/images/hero-viewer.webp";
import SplitText from "@/components/SplitText";
import HeroViewer from "@/components/viewer/HeroViewer";
import { getDict } from "@/lib/i18n";
import { preload } from "react-dom";

/**
 * LAYOUT "centered" = prueba del 08-12-2026 (referencia AxiomAI): nombre del estudio centrado, el titular de LinkedIn y
 * debajo el visor en una tarjeta 16:9 cuyo ancho depende del alto de la pantalla, para que se vea casi entero en la
 * primera vista (en móvil, tarjeta casi cuadrada como antes). Sin botón: el CTA está en la barra.
 * LAYOUT "split"    = portada del 07-12-2026 (texto a la izquierda, visor a la derecha).
 */
const LAYOUT: "centered" | "split" = "centered";

export default function Hero() {
  return LAYOUT === "centered" ? <HeroCentered /> : <HeroSplit />;
}

function HeroCentered() {
  const { hero } = getDict();
  // Póster con dirección de arte: ancho (16:9) desde md, cuadrado en móvil. Cada uno coincide con el encuadre del visor
  // en su formato (el visor fija el campo vertical en formatos anchos), así el fundido póster → 3D no salta.
  const common = {
    alt: hero.viewerAlt,
    fill: true,
    sizes: "(min-width: 768px) min(1500px, 80vw), 92vw",
  } as const;
  // LCP: carga inmediata y precarga de la variante que toca a cada ancho (getImageProps carga en lazy por defecto).
  const { props: wide } = getImageProps({
    ...common,
    src: viewerPosterWide,
    loading: "eager",
    fetchPriority: "high",
  });
  const { props: square } = getImageProps({
    ...common,
    src: viewerPoster,
    loading: "eager",
    fetchPriority: "high",
  });
  preload(square.src, {
    as: "image",
    imageSrcSet: square.srcSet,
    imageSizes: square.sizes,
    fetchPriority: "high",
    media: "(max-width: 767px)",
  });
  preload(wide.src, {
    as: "image",
    imageSrcSet: wide.srcSet,
    imageSizes: wide.sizes,
    fetchPriority: "high",
    media: "(min-width: 768px)",
  });

  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 md:px-8 md:pb-20 md:pt-32 lg:px-12">
      {/* Fondo: limando un anillo en el banco (Pexels, ver _source/work/VIDEO-LICENSE.md; intercambiado con Examples el 15-12-2026), muy oscurecido como el de
          Services. Se carga después del load para no retrasar el póster del visor (LCP). */}
      <AmbientVideo
        src="/video/work-bg/work-ambient.mp4"
        poster={heroAmbientPoster}
        afterLoad
        eagerPoster
        className="opacity-45 saturate-[0.8] md:opacity-55"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.6)_35%,rgba(0,0,0,0.78)_75%,#000_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-420px] h-[900px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.045] blur-[200px]"
      />

      <div className="relative z-10 mx-auto max-w-[1500px] text-center">
        {/* SEO (auditoría 15-12-2026): el H1 es el rol con las palabras clave; "LT Design" queda como marca visual.
            Mismo aspecto que antes: solo cambian las etiquetas. */}
        <p className="intro font-serif text-[clamp(2.75rem,5vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.01em]">
          <SplitText text={hero.brand} step={110} />
        </p>
        <h1
          className="intro-item mx-auto mt-4 text-lg font-normal text-neutral-100 md:mt-5 md:text-xl md:font-light"
          style={{ "--intro-delay": "600ms" } as React.CSSProperties}
        >
          {hero.lead}
        </h1>
        <ul
          className="intro-item mx-auto mt-3 flex flex-col items-center gap-1 text-sm text-neutral-400 md:mt-4 xl:flex-row xl:justify-center xl:gap-0"
          style={{ "--intro-delay": "750ms" } as React.CSSProperties}
        >
          {hero.leadDetails.map((d, i) => (
            <li key={d} className="xl:flex xl:items-center">
              {i > 0 && <span aria-hidden className="mx-4 hidden h-3 w-px bg-white/25 xl:inline-block" />}
              {d}
            </li>
          ))}
        </ul>
      </div>

      {/* VISOR 3D: tarjeta marfil a todo el ancho del contenedor */}
      <div
        className="intro-media relative z-10 mx-auto mt-10 aspect-[16/15] w-full max-w-[1500px] overflow-hidden rounded-[1.75rem] bg-ivory md:mt-9 md:aspect-[16/9] md:w-[min(100%,max(34rem,calc((100svh-22rem)*16/9)))]"
        style={{ "--intro-delay": "400ms" } as React.CSSProperties}
      >
        <div className="absolute inset-0 [filter:sepia(0.05)_brightness(0.985)]">
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={wide.srcSet}
              sizes={wide.sizes}
            />
            <img {...square} alt={hero.viewerAlt} className="object-cover" />
          </picture>
          <HeroViewer
            hint={hero.viewerNote}
            hintTouch={hero.viewerNoteTouch}
            zoomIn={hero.viewerZoomIn}
            zoomOut={hero.viewerZoomOut}
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.05]"
        />
      </div>
    </section>
  );
}

/**
 * Portada (versión final acordada con Luca el 07-12-2026): línea de ciudad en versalitas, titular serif en dos líneas
 * (la segunda en cursiva), frase de apoyo, indicador "01 Explore" y el visor 3D en una tarjeta marfil.
 * Sin botones: el CTA de contacto vive en la barra de navegación.
 */
function HeroSplit() {
  const { hero } = getDict();

  return (
    <section className="relative flex min-h-[92svh] flex-col overflow-hidden px-5 pt-28 sm:px-8 md:px-12 md:pt-32 lg:px-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/[0.05] blur-[100px] md:-right-[200px] md:-top-[300px] md:h-[900px] md:w-[900px] md:bg-white/[0.04] md:blur-[220px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 items-center pb-14">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="max-w-[600px]">
            <p
              className="intro-item flex items-center gap-5 text-[11px] uppercase tracking-[0.32em] text-neutral-200 md:text-xs"
              style={{ "--intro-delay": "150ms" } as React.CSSProperties}
            >
              <span aria-hidden className="h-px w-8 bg-white/45" />
              {hero.eyebrow}
            </p>

            <h1 className="intro mt-8 font-serif text-[clamp(3rem,5.6vw,6.25rem)] font-normal leading-[1.02] tracking-[-0.01em] md:mt-12">
              <SplitText text={hero.title.line1} step={90} />
              <br />
              <em className="italic">
                <SplitText text={hero.title.line2} step={90} />
              </em>
            </h1>

            <p
              className="intro-item mt-8 max-w-[29rem] text-lg leading-relaxed text-neutral-300 md:mt-10 md:text-xl md:leading-[1.55]"
              style={{ "--intro-delay": "900ms" } as React.CSSProperties}
            >
              {hero.text}
            </p>

            {/* Indicador de sección: línea vertical (mitad superior encendida) + "01 Explore" */}
            <a
              href={hero.explore.href}
              className="intro-item group relative mt-10 flex h-[78px] items-start gap-9 pl-5 pt-[18px] text-base text-neutral-100 md:mt-16"
              style={{ "--intro-delay": "1150ms" } as React.CSSProperties}
            >
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-px bg-white/20"
              />
              <span
                aria-hidden
                className="hero-scroll absolute left-0 top-0 h-1/2 w-px bg-white/90"
              />
              <span className="text-sm tabular-nums tracking-[0.12em] text-neutral-300">
                {hero.explore.index}
              </span>
              <span className="transition-colors duration-500 group-hover:text-white">
                {hero.explore.label}
              </span>
            </a>
          </div>

          {/*
            VISOR 3D (v8): el póster es una captura del propio visor (LCP); el visor carga después y aparece encima.
            Código en components/viewer/, assets cifrados en public/3d/h/. Tono marfil con un filtro muy suave.
          */}
          <div
            className="intro-media relative mx-auto aspect-[16/15] w-full max-w-[760px] overflow-hidden rounded-[1.75rem] bg-ivory"
            style={{ "--intro-delay": "300ms" } as React.CSSProperties}
          >
            <div className="absolute inset-0 scale-[1.12] [filter:sepia(0.05)_brightness(0.985)]">
              <Image
                src={viewerPoster}
                alt={hero.viewerAlt}
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 48vw, 92vw"
                placeholder="blur"
                className="object-cover"
              />
              <HeroViewer
                hint={hero.viewerNote}
                hintTouch={hero.viewerNoteTouch}
                zoomIn={hero.viewerZoomIn}
                zoomOut={hero.viewerZoomOut}
              />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/[0.05]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
