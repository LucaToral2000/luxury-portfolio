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

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
