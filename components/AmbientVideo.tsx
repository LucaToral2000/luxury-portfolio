"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = { src: string; poster: StaticImageData; className?: string; afterLoad?: boolean };

/**
 * Vídeo de fondo ambiental (sin sonido, en bucle).
 * - No se descarga hasta que la sección se acerca a la pantalla, y se pausa al salir de ella.
 * - Con "reduced motion" no se reproduce: se queda el póster.
 * - afterLoad: no empieza a descargar hasta que la página ha cargado (para el hero, que no compita con el LCP ni con el visor).
 * - El póster va debajo y el vídeo aparece con un fundido cuando empieza a reproducirse.
 */
export default function AmbientVideo({ src, poster, className = "", afterLoad = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = false;
    let ready = !afterLoad || document.readyState === "complete";
    const start = () => {
      if (!visible || !ready) return;
      setLoad(true);
      video.current?.play().catch(() => {});
    };
    const onLoad = () => {
      ready = true;
      // un respiro tras el load para no pelear con el visor 3D de la portada
      window.setTimeout(start, 600);
    };
    if (!ready) window.addEventListener("load", onLoad, { once: true });
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else video.current?.pause();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.removeEventListener("load", onLoad);
    };
  }, [afterLoad]);

  return (
    <div ref={box} aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <Image src={poster} alt="" fill sizes="100vw" className="object-cover" />
      {load && (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
