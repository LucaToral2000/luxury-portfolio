"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import type { FileStage } from "@/content/types";

/**
 * "One file, every use": lista de fases + una tarjeta de imagen. Al pasar el ratón por una fase (o al tocarla /
 * enfocarla con teclado) la imagen nueva entra como una cortina sobre la anterior. Por defecto: Campaign render.
 * Una fase puede tener varias imágenes (`gallery`): se pasan con la flecha de la derecha.
 *
 * Móvil y tablet (< 1024 px): mecánica de scroll. La sección se queda fija (sticky) mientras bajas y va pasando
 * de Concept a Packshot según lo recorrido; tocar una fase lleva el scroll hasta ella.
 */
const DEFAULT_STAGE = 2; // Campaign render (escritorio)
const MOBILE_QUERY = "(max-width: 1023px)";

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

export default function OneFileSelector({
  stages,
  label,
  nextImage,
}: {
  stages: FileStage[];
  label: string;
  nextImage: string;
}) {
  const n = stages.length;
  const mobile = useSyncExternalStore(subscribeMobile, isMobile, () => false);
  const [desktopActive, setDesktopActive] = useState(
    Math.min(DEFAULT_STAGE, n - 1),
  );
  const [mobileActive, setMobileActive] = useState(0);
  const active = mobile ? mobileActive : desktopActive;
  const [prev, setPrev] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // imagen visible dentro de la galería de cada fase
  const [shot, setShot] = useState<number[]>(() => stages.map(() => 0));
  const [prevShot, setPrevShot] = useState<number | null>(null);

  const select = (i: number) => {
    if (mobile) {
      // En móvil la fase la manda el scroll: tocar una fase baja/sube hasta su tramo
      const el = trackRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const total = el.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: top + ((i + 0.5) / n) * total,
        behavior: "smooth",
      });
      return;
    }
    if (i === active) return;
    setPrev(active);
    setPrevShot(null);
    setDesktopActive(i);
  };

  // Móvil: la fase activa sale del recorrido de scroll por la sección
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
  const images = (st: FileStage) =>
    st.image
      ? [
          { image: st.image, imageAlt: st.imageAlt ?? "" },
          ...(st.gallery ?? []),
        ]
      : [];
  const nextShot = () => {
    const count = images(stages[active]).length;
    if (count < 2) return;
    setPrevShot(shot[active]);
    setShot((s) => s.map((v, i) => (i === active ? (v + 1) % count : v)));
  };
  const activeCount = images(stages[active]).length;

  return (
    <div
      ref={trackRef}
      style={mobile ? { height: `${100 + (n - 1) * 55}svh` } : undefined}
    >
      <div
        className={
          mobile
            ? "sticky top-0 flex h-svh flex-col justify-start gap-6 pb-4 pt-[max(5.5rem,12svh)]"
            : "grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20"
        }
      >
        {/* Fases */}
        <div
          role="tablist"
          aria-label={label}
          aria-orientation="vertical"
          className="order-2 flex gap-7 lg:order-1"
        >
          <div aria-hidden className="relative w-px shrink-0 bg-white/10">
            <div
              className="absolute inset-x-0 top-0 bg-gold transition-[height] duration-700 ease-[var(--ease-luxe)]"
              style={{ height: `${((active + 1) / n) * 100}%` }}
            />
          </div>
          <ol className="flex-1 space-y-1">
            {stages.map((stage, i) => {
              const on = i === active;
              return (
                <li key={stage.title}>
                  <button
                    type="button"
                    role="tab"
                    id={`of-tab-${i}`}
                    aria-selected={on}
                    aria-controls="of-panel"
                    onMouseEnter={() => !mobile && select(i)}
                    onFocus={() => !mobile && select(i)}
                    onClick={() => select(i)}
                    className={`group w-full ${mobile ? "py-1.5" : "py-3"} text-left transition-opacity duration-500 ${on ? "opacity-100" : "opacity-40 hover:opacity-80"}`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`w-4 text-sm tabular-nums transition-colors duration-500 ${on ? "text-gold" : "text-neutral-500"}`}
                      >
                        {i + 1}
                      </span>
                      <span
                        className={`font-light ${mobile ? "text-lg" : "text-xl md:text-2xl"}`}
                      >
                        {stage.title}
                      </span>
                    </span>
                    <span
                      className={`grid pl-8 transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-luxe)] ${
                        on
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span
                          className={`block pt-2 leading-relaxed text-neutral-400 ${mobile ? "text-sm" : ""}`}
                        >
                          {stage.text}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Imagen */}
        <div
          id="of-panel"
          role="tabpanel"
          aria-labelledby={`of-tab-${active}`}
          className={`relative order-1 mx-auto aspect-square w-full overflow-hidden rounded-[1.75rem] bg-neutral-950 lg:order-2 ${
            mobile ? "max-w-[min(100%,46svh)] shrink-0" : "max-w-[640px]"
          }`}
        >
          {stages.map((stage, i) => {
            const state =
              i === active ? "active" : i === prev ? "prev" : "idle";
            const list = images(stage);
            return (
              <div
                key={stage.title}
                data-state={state}
                aria-hidden={i !== active}
                className="of-card absolute inset-0"
              >
                <div className="of-card-img absolute inset-0">
                  {list.length ? (
                    list.map((img, j) => {
                      const sub =
                        j === shot[i]
                          ? "active"
                          : i === active && j === prevShot
                            ? "prev"
                            : "idle";
                      return (
                        <div
                          key={j}
                          data-state={
                            j === 0 && list.length === 1 ? "active" : sub
                          }
                          className="of-shot absolute inset-0"
                        >
                          <Image
                            src={img.image}
                            alt={img.imageAlt}
                            fill
                            sizes="(min-width: 1024px) 44vw, 92vw"
                            placeholder="blur"
                            className="object-cover"
                            loading={
                              i === DEFAULT_STAGE && j === 0 ? "eager" : "lazy"
                            }
                          />
                        </div>
                      );
                    })
                  ) : (
                    <ImagePlaceholder hint={stage.title} />
                  )}
                </div>
              </div>
            );
          })}
          {activeCount > 1 && (
            <button
              type="button"
              onClick={nextShot}
              aria-label={nextImage}
              title={nextImage}
              className="absolute right-4 top-1/2 z-30 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-black/45 text-white backdrop-blur transition duration-300 hover:bg-black/70 md:right-5"
            >
              <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4">
                <path
                  d="M6 3l5 5-5 5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
          {activeCount > 1 && (
            <div
              aria-hidden
              className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2"
            >
              {Array.from({ length: activeCount }, (_, j) => (
                <span
                  key={j}
                  className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${j === shot[active] ? "bg-white" : "bg-white/40"}`}
                />
              ))}
            </div>
          )}
          <div
            aria-hidden
            className="absolute bottom-5 left-5 z-30 rounded-full bg-black/55 px-4 py-1 text-sm tabular-nums text-neutral-100 backdrop-blur"
          >
            {active + 1} / {n}
          </div>
        </div>
      </div>
    </div>
  );
}
