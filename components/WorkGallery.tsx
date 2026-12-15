"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { WorkMedia } from "@/content/types";

/**
 * Galería de una tarjeta de "Examples of my work" (la misma para las seis).
 * - Reposo: la portada (medio 0).
 * - Ratón encima / foco con teclado: recorre el resto con fundidos; los vídeos se reproducen sin sonido hasta el final
 *   y luego pasa al siguiente. Al salir vuelve a la portada.
 * - Táctil: un toque activa y los siguientes avanzan (no captura el gesto de scroll).
 * - Solo una tarjeta activa a la vez (y por tanto un solo vídeo sonando): evento "work-gallery" en window.
 * - prefers-reduced-motion: no avanza sola; se avanza con clic, toque o Enter.
 * - Los vídeos no se descargan hasta la primera activación (preload="none" hasta entonces).
 * - tapHint (solo la primera tarjeta): en pantallas táctiles, una píldora discreta "Tap to explore" con un pulso suave;
 *   desaparece en cuanto se toca cualquier tarjeta. En escritorio no se muestra (el hover ya lo descubre).
 */
const IMAGE_MS = 2600;

export default function WorkGallery({
  media,
  label,
  next,
  tapHint,
}: {
  media: WorkMedia[];
  label: string;
  next: string;
  tapHint?: string;
}) {
  const id = useId();
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);
  const [touched, setTouched] = useState(false); // ya se activó alguna vez: los vídeos pueden cargar
  const [playing, setPlaying] = useState<number | null>(null); // vídeo que ya tiene imagen (para fundir el póster)
  const [hintGone, setHintGone] = useState(false); // ya se tocó alguna tarjeta: el aviso sobra
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const reduced = useRef(false);
  const n = media.length;
  const many = n > 1;

  // Desactivar: vuelta a la portada y vídeos parados
  const deactivate = useCallback(() => {
    setActive(false);
    setIndex(0);
    setPlaying(null);
    videos.current.forEach((v) => {
      if (!v) return;
      v.pause();
      v.currentTime = 0;
    });
  }, []);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onOther = (e: Event) => {
      setHintGone(true);
      if ((e as CustomEvent<string>).detail !== id) deactivate();
    };
    window.addEventListener("work-gallery", onOther);
    return () => window.removeEventListener("work-gallery", onOther);
  }, [id, deactivate]);

  const activate = useCallback(() => {
    if (!many) return;
    window.dispatchEvent(new CustomEvent("work-gallery", { detail: id }));
    setTouched(true);
    setActive(true);
    // Al entrar se ve ya el segundo recurso: el hover "descubre" el proyecto
    setIndex((i) => (i === 0 ? 1 : i));
  }, [id, many]);

  const advance = useCallback(() => setIndex((i) => (i + 1) % n), [n]);

  // Recorrido automático: imágenes con temporizador, vídeos hasta que terminan
  useEffect(() => {
    if (!active) return;
    const m = media[index];
    videos.current.forEach((v, i) => {
      if (v && i !== index) {
        v.pause();
        v.currentTime = 0;
      }
    });
    if (m.kind === "video") {
      const v = videos.current[index];
      if (v && !reduced.current) {
        v.muted = true;
        void v.play().catch(() => {});
      }
      return;
    }
    if (reduced.current) return;
    const t = window.setTimeout(advance, IMAGE_MS);
    return () => window.clearTimeout(t);
  }, [active, index, media, advance]);

  if (!n) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (!many) return;
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowRight") {
      e.preventDefault();
      if (!active) activate();
      else advance();
    } else if (e.key === "Escape") deactivate();
  };

  return (
    <div
      className="absolute inset-0"
      role={many ? "group" : undefined}
      aria-roledescription={many ? "carousel" : undefined}
      aria-label={many ? label : undefined}
      tabIndex={many ? 0 : undefined}
      onMouseEnter={(e) => {
        if (e.nativeEvent instanceof MouseEvent && window.matchMedia("(hover: hover)").matches) activate();
      }}
      onMouseLeave={deactivate}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) activate();
      }}
      onBlur={deactivate}
      onKeyDown={onKey}
      onClick={() => {
        if (!many || window.matchMedia("(hover: hover)").matches) return;
        if (!active) activate();
        else advance();
      }}
    >
      {media.map((m, i) => {
        const shown = i === index;
        const fit = m.fit === "contain" ? "object-contain" : "object-cover";
        return (
          <div
            key={i}
            aria-hidden={!shown}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-[var(--ease-luxe)] ${shown ? "opacity-100" : "opacity-0"}`}
          >
            {m.kind === "image" ? (
              <Image
                src={m.src}
                alt={m.alt}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                placeholder="blur"
                className={fit}
                style={{ objectPosition: m.position ?? "50% 50%" }}
              />
            ) : (
              <>
                <Image
                  src={m.poster}
                  alt={m.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                  placeholder="blur"
                  className={fit}
                  style={{ objectPosition: m.position ?? "50% 50%" }}
                />
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={touched ? m.src : undefined}
                  muted
                  playsInline
                  preload={touched ? "auto" : "none"}
                  aria-hidden
                  tabIndex={-1}
                  onPlaying={() => setPlaying(i)}
                  onEnded={() => {
                    if (active) advance();
                  }}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${fit} ${playing === i ? "opacity-100" : "opacity-0"}`}
                  style={{ objectPosition: m.position ?? "50% 50%" }}
                />
              </>
            )}
          </div>
        );
      })}

      {/* Indicador discreto: una línea fina por recurso, solo mientras la galería está activa */}
      {many && (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-4 bottom-4 flex gap-1.5 transition-opacity duration-700 ${active ? "opacity-100" : "opacity-0"}`}
        >
          {media.map((_, i) => (
            <span key={i} className={`h-px flex-1 transition-colors duration-700 ${i === index ? "bg-white/90" : "bg-white/30"}`} />
          ))}
        </div>
      )}
      {/* Aviso táctil (primera tarjeta): oculto con ratón (hover) y tras el primer toque */}
      {many && tapHint && (
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-0 bottom-4 hidden justify-center transition-opacity duration-700 [@media(hover:none)]:flex ${hintGone || active ? "opacity-0" : "opacity-100"}`}
        >
          <span className="flex items-center gap-2 rounded-full border border-white/15 bg-black/45 py-1.5 pl-2 pr-3 text-[11px] font-light tracking-wide text-white/85 backdrop-blur-md">
            <span className="relative grid h-3 w-3 place-items-center">
              <span className="tap-ping absolute inset-0 rounded-full border border-white/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
            </span>
            {tapHint}
          </span>
        </div>
      )}
      {many && <span className="sr-only">{next}</span>}
    </div>
  );
}
