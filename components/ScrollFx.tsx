"use client";

import { useEffect } from "react";
import { isFinePointer, prefersReducedMotion } from "@/lib/media";

/**
 * Un solo bucle de scroll para toda la web (en lugar de un listener por componente):
 * - [data-parallax="0.08"]: desplaza el elemento según su posición en pantalla (solo escritorio).
 * - [data-scrub]: escribe --p (0→1) según cuánto se ha recorrido la sección, y data-step con el paso actual
 *   (data-steps="4"). Lo usa la secuencia de "One file" (solo escritorio, ver CSS).
 * - [data-count="500"]: cuenta de 0 al valor la primera vez que aparece (también en móvil, es barato).
 * Solo trabaja con lo que está cerca de la pantalla (IntersectionObserver).
 */
export default function ScrollFx() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const desktop = isFinePointer() && window.matchMedia("(min-width: 1024px)").matches;

    const active = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) active.add(el);
          else active.delete(el);
        }
        tick();
      },
      { rootMargin: "20% 0px 20% 0px" },
    );

    const moving = desktop
      ? Array.from(document.querySelectorAll<HTMLElement>("[data-parallax], [data-scrub]"))
      : Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    moving.forEach((el) => io.observe(el));

    let frame = 0;
    function update() {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of active) {
        const r = el.getBoundingClientRect();
        if (el.dataset.parallax !== undefined) {
          const speed = Number(el.dataset.parallax) || 0.08;
          const offset = (r.top + r.height / 2 - vh / 2) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        }
        if (el.dataset.scrub !== undefined) {
          const total = r.height - vh;
          const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
          el.style.setProperty("--p", p.toFixed(4));
          const steps = Number(el.dataset.steps) || 1;
          const step = String(Math.min(steps - 1, Math.floor(p * steps)));
          if (el.dataset.step !== step) el.dataset.step = step;
        }
      }
    }
    function tick() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });

    // Contadores
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    // Los que aún no se ven empiezan en 0 (el HTML trae el valor final para SEO y sin JS)
    counters.forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) el.textContent = `0${el.dataset.suffix ?? ""}`;
    });
    const countIo = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          countIo.unobserve(el);
          const target = Number(el.dataset.count);
          const suffix = el.dataset.suffix ?? "";
          const start = performance.now();
          const dur = 1600;
          const run = (t: number) => {
            const k = Math.min(1, (t - start) / dur);
            const eased = 1 - Math.pow(1 - k, 4);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (k < 1) requestAnimationFrame(run);
          };
          requestAnimationFrame(run);
        }
      },
      { threshold: 0.6 },
    );
    counters.forEach((el) => countIo.observe(el));

    return () => {
      io.disconnect();
      countIo.disconnect();
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
