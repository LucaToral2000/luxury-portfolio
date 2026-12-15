"use client";

import { useEffect, useRef, useState } from "react";
import { k } from "./k";

const ASSETS = {
  glb: "/3d/h/a.bin",
  stones: "/3d/h/b.bin",
  hdr: "/3d/h/e.exr",
  floor: "/3d/h/f.png",
  placement: "/3d/h/c.bin",
};

function webglOk() {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Visor 3D de la portada. El póster (imagen fija, servida por el padre) es lo que se pinta primero y cuenta como LCP;
 * el visor se descarga después de que la página haya cargado y en un momento libre del navegador, y aparece con un
 * fundido cuando ya tiene el primer fotograma. Sin WebGL2, con ahorro de datos o con reduced-motion se queda el póster.
 */
export default function HeroViewer({
  hint,
  hintTouch,
  zoomIn,
  zoomOut,
}: {
  hint: string;
  hintTouch: string;
  zoomIn: string;
  zoomOut: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const api = useRef<{ zoomBy: (f: number) => void } | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touch, setTouch] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !webglOk()) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let cancelled = false;
    let viewer: { dispose: () => void; zoomBy: (f: number) => void } | null = null;
    let idle = 0;

    const boot = async () => {
      if (cancelled) return;
      const { start } = await import("./halo-viewer.js");
      if (cancelled) return;
      setTouch(coarse);
      setLoading(true);
      try {
        viewer = await start(el, {
          assets: ASSETS,
          key: k(),
          // También en táctil (15-12-2026): giro con gesto horizontal; el vertical sigue bajando la página.
          interactive: true,
          maxPixelRatio: coarse ? 1.5 : 2,
          onFirstFrame: () => {
            if (cancelled) return;
            setReady(true);
            setLoading(false);
          },
        });
        api.current = viewer;
        if (cancelled) viewer?.dispose();
      } catch {
        /* si algo falla, se queda el póster */
        setLoading(false);
      }
    };

    // Se descarga solo cuando el hueco está cerca de la pantalla (en móvil queda debajo del texto)
    let near = false;
    let loaded = document.readyState === "complete";
    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near = true;
        nearIo.disconnect();
        if (loaded) schedule();
      },
      { rootMargin: "300px 0px" },
    );
    nearIo.observe(el);

    const schedule = () => {
      if (!near || idle) return;
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      idle = ric ? ric(() => void boot(), { timeout: 2500 }) : window.setTimeout(() => void boot(), 600);
    };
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
    };
  }, []);

  return (
    <>
      <div
        ref={ref}
        data-lenis-prevent
        onContextMenu={(e) => e.preventDefault()}
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"} ${touch ? "" : "cursor-grab active:cursor-grabbing"}`}
      />
      {/* Mientras el visor se prepara (descarga + calentamiento): una línea dorada fina */}
      <div
        aria-hidden
        className={`pointer-events-none absolute bottom-[8.5%] left-1/2 h-px w-24 -translate-x-1/2 overflow-hidden bg-black/10 transition-opacity duration-700 ${loading ? "opacity-100" : "opacity-0"}`}
      >
        <span className="viewer-loading absolute inset-y-0 left-0 w-1/3 bg-gold" />
      </div>
      {ready && (
        <p className="pointer-events-none absolute bottom-[9%] left-1/2 -translate-x-1/2 animate-fade-in whitespace-nowrap rounded-full bg-black/5 px-4 py-2 text-xs text-neutral-500">
          {touch ? hintTouch : hint}
        </p>
      )}
      {ready && (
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
      )}
    </>
  );
}
