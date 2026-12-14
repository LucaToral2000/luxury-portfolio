"use client";

import { useContext, useEffect, useRef, useState } from "react";
import { PanelActive } from "@/components/OfferTabs";
import { k } from "./k";
import type { ViewerPiece } from "./pieces-viewer.js";

// Piezas del visor de ofertas (orden = flechas). Valores del visor de Luca (visor-3piezas-v11, 10-12-2026).
// La pieza 1 usa los mismos archivos que la portada (/3d/h) y el HDRI es el mismo: el navegador ya los tiene.
const GOLD = { color: [1.0, 0.7, 0.28] as [number, number, number], roughness: 0.17 };
const PIECES: ViewerPiece[] = [
  { id: "halo", glb: "/3d/h/a.bin", stones: "/3d/h/b.bin", placement: "/3d/h/c.bin", floor: "/3d/h/f.png",
    metal: GOLD, camera: { elevationDeg: 25, azimuthDeg: 55, distance: 0.11 }, azimuthRangeDeg: [-50, 105] },
  { id: "entrelazado", glb: "/3d/p2/a.bin", stones: "/3d/p2/b.bin", placement: "/3d/p2/c.bin", floor: "/3d/p2/f.png",
    metal: GOLD, camera: { elevationDeg: 30, azimuthDeg: 130, distance: 0.11 }, azimuthRangeDeg: [-180, 180] },
  { id: "trespiedras", glb: "/3d/p3/a.bin", stones: "/3d/p3/b.bin", placement: "/3d/p3/c.bin", floor: "/3d/p3/f.png",
    metal: GOLD, camera: { elevationDeg: 30, azimuthDeg: 25, distance: 0.11 }, azimuthRangeDeg: [-180, 180] },
];
const HDR = "/3d/h/e.exr";

type Api = Awaited<ReturnType<typeof import("./pieces-viewer.js").start>>;

function webglOk() {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Visor 3D de la pestaña "Interactive 3D". Solo se descarga cuando la pestaña está abierta y el hueco está cerca de
 * la pantalla (y la página ya ha cargado); con la pestaña cerrada deja de pintar. Mismo comportamiento que el de la
 * portada: sin WebGL2, con ahorro de datos o con reduced-motion se queda el póster; en táctil solo autorrotación.
 */
export default function PiecesViewer({
  hint,
  zoomIn,
  zoomOut,
  prev,
  next,
}: {
  hint: string;
  zoomIn: string;
  zoomOut: string;
  prev: string;
  next: string;
}) {
  const active = useContext(PanelActive);
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);
  const activeRef = useRef(active);
  const [want, setWant] = useState(false); // se ha abierto la pestaña al menos una vez
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touch, setTouch] = useState(false);
  const [current, setCurrent] = useState(0);
  const [used, setUsed] = useState(false); // tras el primer gesto o cambio de pieza se quita la pista (tapa las piezas de pie)

  // la primera vez que se abre la pestaña se pide el visor (estado derivado, sin efecto)
  if (active && !want) setWant(true);
  useEffect(() => {
    activeRef.current = active;
    api.current?.pause(!active);
  }, [active]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !want) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !webglOk()) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let cancelled = false;
    let viewer: Api | null = null;
    let idle = 0;

    const boot = async () => {
      if (cancelled) return;
      const { start } = await import("./pieces-viewer.js");
      if (cancelled) return;
      setTouch(coarse);
      setLoading(true);
      try {
        viewer = await start(el, {
          pieces: PIECES,
          hdr: HDR,
          key: k(),
          interactive: !coarse,
          maxPixelRatio: coarse ? 1.25 : 1.5,
          onFirstFrame: () => {
            if (cancelled) return;
            setReady(true);
            setLoading(false);
          },
          onPiece: (i) => !cancelled && setCurrent(i),
        });
        if (cancelled) {
          viewer.dispose();
          return;
        }
        api.current = viewer;
        viewer.pause(!activeRef.current); // por si se cambió de pestaña mientras cargaba
      } catch {
        /* si algo falla, se queda el póster */
        setLoading(false);
      }
    };

    let near = false;
    let loaded = document.readyState === "complete";
    const schedule = () => {
      if (!near || !loaded || idle) return;
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      idle = ric ? ric(() => void boot(), { timeout: 1500 }) : window.setTimeout(() => void boot(), 300);
    };
    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near = true;
        nearIo.disconnect();
        schedule();
      },
      { rootMargin: "300px 0px" },
    );
    nearIo.observe(el);
    const onLoad = () => {
      loaded = true;
      schedule();
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    return () => {
      cancelled = true;
      nearIo.disconnect();
      window.removeEventListener("load", onLoad);
      const cic = (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback;
      if (cic) cic(idle);
      else window.clearTimeout(idle);
      viewer?.dispose();
      api.current = null;
    };
  }, [want]);

  const navBtn =
    "absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/75 text-neutral-700 shadow-[0_1px_6px_rgba(0,0,0,0.08)] backdrop-blur transition duration-300 hover:bg-white hover:text-black disabled:invisible";

  return (
    <>
      {/* Con el visor listo se tapa el póster: al cambiar de pieza el lienzo se funde a blanco, no a la foto */}
      {ready && <div aria-hidden className="absolute inset-0 bg-white" />}
      <div
        ref={ref}
        data-lenis-prevent
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={() => setUsed(true)}
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"} ${touch ? "" : "cursor-grab active:cursor-grabbing"}`}
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-[8.5%] left-1/2 h-px w-24 -translate-x-1/2 overflow-hidden bg-black/10 transition-opacity duration-700 ${loading ? "opacity-100" : "opacity-0"}`}
      >
        <span className="viewer-loading absolute inset-y-0 left-0 w-1/3 bg-gold" />
      </div>
      {ready && (
        <>
          <button
            type="button"
            aria-label={prev}
            title={prev}
            disabled={current <= 0}
            onClick={() => {
              setUsed(true);
              void api.current?.setPiece(current - 1);
            }}
            className={`${navBtn} left-3 animate-fade-in md:left-5`}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={next}
            title={next}
            disabled={current >= PIECES.length - 1}
            onClick={() => {
              setUsed(true);
              void api.current?.setPiece(current + 1);
            }}
            className={`${navBtn} right-3 animate-fade-in md:right-5`}
          >
            <svg aria-hidden viewBox="0 0 24 24" className="h-[18px] w-[18px]">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {!touch && !used && (
            <p className="pointer-events-none absolute bottom-[9%] left-1/2 -translate-x-1/2 animate-fade-in rounded-full bg-black/5 px-4 py-2 text-xs text-neutral-500">
              {hint}
            </p>
          )}
          <div className="absolute bottom-[8.5%] right-[9%] flex animate-fade-in flex-col gap-2">
            {[
              { f: 0.8, label: zoomIn, d: "M8 3v10M3 8h10" },
              { f: 1.25, label: zoomOut, d: "M3 8h10" },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-label={b.label}
                title={b.label}
                onClick={() => api.current?.zoomBy(b.f)}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/70 text-neutral-700 shadow-[0_1px_6px_rgba(0,0,0,0.08)] backdrop-blur transition duration-300 hover:bg-white hover:text-black"
              >
                <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5">
                  <path d={b.d} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
