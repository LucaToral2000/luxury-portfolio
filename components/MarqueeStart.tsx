"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Arranca el banner de marcas solo cuando se ve entero, y tras una pausa (HOLD_MS) con las primeras marcas quietas
 * (Pandora, Two Jeys, D'Or Joiers). Hasta entonces la pista está parada en su posición inicial (ver .marquee-track en
 * globals.css). Una vez arrancado ya no se para al salir de pantalla (solo con el ratón encima).
 */
const HOLD_MS = 2200;

export default function MarqueeStart({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        // "entero": casi todo el banner dentro de la pantalla (0.98 por redondeos de subpíxel)
        if (e.intersectionRatio >= 0.98) {
          if (!t) t = window.setTimeout(() => {
            el.dataset.run = "";
            io.disconnect();
          }, HOLD_MS);
        } else if (t) {
          // si se va antes de que acabe la pausa, la pausa vuelve a empezar la próxima vez
          window.clearTimeout(t);
          t = 0;
        }
      },
      { threshold: [0, 0.5, 0.98, 1] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="marquee-mask overflow-hidden">
      {children}
    </div>
  );
}
