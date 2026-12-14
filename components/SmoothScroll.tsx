"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { isFinePointer, prefersReducedMotion } from "@/lib/media";

/** Scroll suave solo en escritorio. En móvil se deja el scroll nativo (más rápido y natural). */
export default function SmoothScroll() {
  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.4,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      anchors: { offset: -80 },
    });

    // Accesible para otros componentes (p. ej. el logo, que sube arriba del todo)
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
