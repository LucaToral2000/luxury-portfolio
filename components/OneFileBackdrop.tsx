"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import type { FileStage } from "@/content/types";
import concept from "@/assets/images/halo-of1-concept.webp";
import conceptWide from "@/assets/images/halo-of1-concept-wide.webp";
import conceptTall from "@/assets/images/halo-of1-concept-tall.webp";
import cad from "@/assets/images/halo-of2-cad.webp";
import cadWide from "@/assets/images/halo-of2-cad-wide.webp";
import cadTall from "@/assets/images/halo-of2-cad-tall.webp";
import campaign from "@/assets/images/halo-of3-campaign.webp";
import campaignWide from "@/assets/images/halo-of3-campaign-wide.webp";
import campaignTall from "@/assets/images/halo-of3-campaign-tall.webp";
import blue from "@/assets/images/halo-of3-campaign-blue.webp";
import blueWide from "@/assets/images/halo-of3-campaign-blue-wide.webp";
import blueTall from "@/assets/images/halo-of3-campaign-blue-tall.webp";
import rose from "@/assets/images/halo-of3-campaign-rose.webp";
import roseWide from "@/assets/images/halo-of3-campaign-rose-wide.webp";
import roseTall from "@/assets/images/halo-of3-campaign-rose-tall.webp";
import packshot from "@/assets/images/halo-of4-packshot.webp";
import packshotWide from "@/assets/images/halo-of4-packshot-wide.webp";
import packshotTall from "@/assets/images/halo-of4-packshot-tall.webp";

/**
 * "One file, every use" — VARIANTE DE PRUEBA (7-12-2026): la foto de la fase es el fondo de toda la sección y los
 * títulos van en una barra translúcida en el centro. Al cambiar de título cambia el fondo (cortina de abajo arriba).
 * Para volver a la versión anterior: en components/sections/OneFile.tsx, LAYOUT = "classic".
 *
 * Fondos: versiones ancha (16:9, escritorio) y alta (9:16, móvil) de cada imagen, con la pieza a su resolución original
 * y los bordes extendidos (scripts/onefile-backdrops.py). Si una imagen no tiene versión extendida se usa la cuadrada.
 * Escritorio: hover/clic/foco, por defecto Campaign render. Móvil/tablet: la sección se queda fija y avanza con el scroll.
 */
const BACKDROPS = new Map<string, { wide: StaticImageData; tall: StaticImageData }>([
  [concept.src, { wide: conceptWide, tall: conceptTall }],
  [cad.src, { wide: cadWide, tall: cadTall }],
  [campaign.src, { wide: campaignWide, tall: campaignTall }],
  [blue.src, { wide: blueWide, tall: blueTall }],
  [rose.src, { wide: roseWide, tall: roseTall }],
  [packshot.src, { wide: packshotWide, tall: packshotTall }],
]);

const DEFAULT_STAGE = 2; // Campaign render (escritorio)
const MOBILE_QUERY = "(max-width: 1023px)";
function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

type Props = { stages: FileStage[]; title: string; text: string; nextImage: string };

export default function OneFileBackdrop({ stages, title, text, nextImage }: Props) {
  const n = stages.length;
  const mobile = useSyncExternalStore(subscribeMobile, isMobile, () => false);
  const [desktopActive, setDesktopActive] = useState(Math.min(DEFAULT_STAGE, n - 1));
  const [mobileActive, setMobileActive] = useState(0);
  const active = mobile ? mobileActive : desktopActive;
  const [prev, setPrev] = useState<number | null>(null);
  const [shot, setShot] = useState<number[]>(() => stages.map(() => 0));
  const [prevShot, setPrevShot] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const images = (st: FileStage) => (st.image ? [{ image: st.image, imageAlt: st.imageAlt ?? "" }, ...(st.gallery ?? [])] : []);
  const activeCount = images(stages[active]).length;

  const select = (i: number) => {
    if (mobile) {
      const el = trackRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const total = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + ((i + 0.5) / n) * total, behavior: "smooth" });
      return;
    }
    if (i === active) return;
    setPrev(active);
    setPrevShot(null);
    setDesktopActive(i);
  };
  const nextShot = () => {
    if (activeCount < 2) return;
    setPrevShot(shot[active]);
    setShot((s) => s.map((v, i) => (i === active ? (v + 1) % activeCount : v)));
  };

  // Móvil: la fase sale del recorrido de scroll por la sección
  useEffect(() => {
    if (!mobile) return;
    const el = trackRef.current;
    if (!el) return;
    let frame = 0;
    let last: number | null = null;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      const step = Math.min(n - 1, Math.floor(p * n));
      if (step === last) return;
      if (last !== null) {
        setPrev(last);
        setPrevShot(null);
      }
      last = step;
      setMobileActive(step);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [mobile, n]);

  const galleryControls =
    activeCount > 1 ? (
      <div className="flex items-center gap-4">
        <div aria-hidden className="flex gap-2">
          {Array.from({ length: activeCount }, (_, j) => (
            <span key={j} className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${j === shot[active] ? "bg-white" : "bg-white/40"}`} />
          ))}
        </div>
        <button
          type="button"
          onClick={nextShot}
          aria-label={nextImage}
          title={nextImage}
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur transition duration-300 hover:bg-black/70"
        >
          <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4">
            <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    ) : null;

  return (
    <div ref={trackRef} style={mobile ? { height: `${100 + (n - 1) * 60}svh` } : undefined}>
      <div
        className={`relative isolate overflow-hidden ${
          mobile ? "sticky top-0 h-svh" : "h-[100svh] max-h-[1080px] min-h-[680px]"
        }`}
      >
        {/* Fondos */}
        <div id="of-panel" role="tabpanel" aria-labelledby={`of-tab-${active}`} className="absolute inset-0 -z-10 bg-neutral-950">
          {stages.map((stage, i) => {
            const state = i === active ? "active" : i === prev ? "prev" : "idle";
            const list = images(stage);
            return (
              <div key={stage.title} data-state={state} aria-hidden={i !== active} className="of-card absolute inset-0">
                <div className="of-card-img absolute inset-0">
                  {list.length ? (
                    list.map((img, j) => {
                      const sub = list.length === 1 ? "active" : j === shot[i] ? "active" : i === active && j === prevShot ? "prev" : "idle";
                      const bd = BACKDROPS.get(img.image.src);
                      return (
                        <div key={j} data-state={sub} className="of-shot absolute inset-0">
                          {/* Ancha en escritorio, alta en móvil (la oculta no se descarga: va en lazy y display:none). Antes la primera
                              ancha iba en eager: React la precargaba en <head> (también en móvil) y competía con el LCP (auditoría 15-12-2026). */}
                          <Image
                            src={bd?.wide ?? img.image}
                            alt={img.imageAlt}
                            fill
                            sizes="100vw"
                            placeholder="blur"
                            loading="lazy"
                            className="hidden object-cover lg:block"
                          />
                          <Image
                            src={bd?.tall ?? img.image}
                            alt=""
                            fill
                            sizes="100vw"
                            placeholder="blur"
                            loading="lazy"
                            className="object-cover lg:hidden"
                          />
                        </div>
                      );
                    })
                  ) : (
                    <div className="absolute inset-0 bg-neutral-950 p-6 pb-40 pt-64">
                      <ImagePlaceholder hint={stage.title} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* Lectura: oscurece arriba y abajo para fundir con las secciones negras y que el texto se lea */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-black/20" />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/85 via-transparent to-black/85" />

        {/* Título de la sección */}
        <div className="absolute inset-x-0 top-0 px-5 pt-24 sm:px-8 md:px-12 md:pt-32 lg:px-20">
          <div className="mx-auto max-w-[1500px]">
            <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-extralight leading-[1.02] text-white">{title}</h2>
            <p className="mt-4 hidden max-w-[44ch] leading-relaxed text-neutral-200 md:block md:text-lg">{text}</p>
          </div>
        </div>

        {mobile ? (
          /* Móvil: la barra va abajo (en el centro taparía la pieza) y solo muestra la fase activa */
          <div className="absolute inset-x-0 bottom-0 px-5 pb-8 pt-6 sm:px-8">
            <div role="tablist" aria-label={title} className="mb-5 flex gap-2">
              {stages.map((stage, i) => (
                <button
                  key={stage.title}
                  type="button"
                  role="tab"
                  id={`of-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="of-panel"
                  aria-label={stage.title}
                  onClick={() => select(i)}
                  className="flex-1 py-3"
                >
                  <span className={`block h-px transition-colors duration-500 ${i <= active ? "bg-gold" : "bg-white/30"}`} />
                </button>
              ))}
            </div>
            <div className="flex items-end justify-between gap-4">
              <div key={active} className="animate-fade-in">
                <p className="text-2xl font-light text-white">{stages[active].title}</p>
                <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-neutral-200">{stages[active].text}</p>
              </div>
              {galleryControls}
            </div>
          </div>
        ) : (
          <>
            {/* Barra de títulos en el centro */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-y border-white/15 bg-black/45 backdrop-blur-[6px]">
              <div role="tablist" aria-label={title} className="mx-auto max-w-[1500px] px-12 py-6 lg:px-20">
                <ol className="flex items-start justify-center gap-x-10 xl:gap-x-16">
                  {stages.map((stage, i) => {
                    const on = i === active;
                    return (
                      <li key={stage.title} className="text-center">
                        <button
                          type="button"
                          role="tab"
                          id={`of-tab-${i}`}
                          aria-selected={on}
                          aria-controls="of-panel"
                          onMouseEnter={() => select(i)}
                          onFocus={() => select(i)}
                          onClick={() => select(i)}
                          className={`group relative inline-flex items-baseline py-2 text-white transition-opacity duration-500 ${
                            on ? "opacity-100" : "opacity-45 hover:opacity-80"
                          }`}
                        >
                          <span className="text-xl font-light xl:text-2xl">{stage.title}</span>
                          <span
                            aria-hidden
                            className={`absolute -bottom-1 left-0 right-0 h-px origin-left bg-gold transition-transform duration-700 ease-[var(--ease-luxe)] ${
                              on ? "scale-x-100" : "scale-x-0"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <p key={active} className="animate-fade-in mx-auto mt-4 max-w-[56ch] text-center text-lg leading-relaxed text-neutral-100">
                  {stages[active].text}
                </p>
              </div>
            </div>

            {/* Pie: puntos y flecha de la galería */}
            <div className="absolute inset-x-0 bottom-0 px-12 pb-10 lg:px-20">
              <div className="mx-auto flex max-w-[1500px] items-center justify-end gap-6">
                {galleryControls}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
