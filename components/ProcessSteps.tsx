"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

/**
 * "Working together": cuatro etapas con número editorial, una línea fina independiente debajo
 * (con un punto alineado al centro de cada número) y título + descripción.
 *
 * Línea: cada etapa dibuja su propio tramo (base gris + capa dorada que se escala desde la izquierda),
 * así los tramos se unen en una sola línea continua sin medir nada en JavaScript.
 *  - Entrada (una sola vez, IntersectionObserver): los tramos se dibujan de izquierda a derecha en cadena,
 *    los puntos y números aparecen escalonados y después los textos.
 *  - Etapa activa (hover, foco de teclado o toque): número y título ganan contraste, su punto pasa a dorado
 *    y el dorado recorre la línea desde el inicio hasta ese punto. Las demás etapas bajan un poco.
 *  - La línea dorada solo indica qué etapa se está mirando; no es un seguimiento de ningún encargo.
 * Escritorio ≥1024 px: una fila de cuatro. Tablet 768–1023 px: 2 × 2. Móvil: vertical, número a la izquierda
 * y línea vertical que une las etapas.
 */

type Phase = "static" | "pending" | "in" | "done";

const LINE_MS = 300; // por tramo → ~1200 ms la línea completa
const T = "duration-300 ease-[var(--ease-luxe)] motion-reduce:transition-none";

function Dot({ on, passed, hidden, delay, className }: { on: boolean; passed: boolean; hidden: boolean; delay: number; className: string }) {
  return (
    <span
      className={`absolute top-0 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background-color,box-shadow,opacity,scale] ${T} ${className} ${
        on ? "bg-gold shadow-[0_0_0_4px_rgba(179,154,119,0.16)]" : passed ? "bg-gold/70" : "bg-neutral-500"
      } ${hidden ? "scale-0 opacity-0" : "scale-100 opacity-100"}`}
      style={{ transitionDelay: `${delay}ms` }}
    />
  );
}

export default function ProcessSteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [phase, setPhase] = useState<Phase>("static");
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const touch = useRef(false);
  const active = hover ?? focus ?? picked;
  const last = steps.length - 1;

  // Entrada: sin JavaScript o con "reduced motion" la sección se ve directamente en su estado final.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        raf = requestAnimationFrame(() => setPhase("in"));
      },
      { threshold: 0.35 },
    );
    // Se oculta solo lo que todavía no se ha visto
    raf = requestAnimationFrame(() => {
      setPhase("pending");
      io.observe(el);
    });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  // Al terminar la entrada se quitan los retardos (si no, el hover tardaría en volver al reposo)
  useEffect(() => {
    if (phase !== "in") return;
    const t = setTimeout(() => setPhase("done"), steps.length * LINE_MS + 900);
    return () => clearTimeout(t);
  }, [phase, steps.length]);

  const hidden = phase === "pending";
  // Retardos de entrada: el tramo i empieza cuando acaba el anterior
  const lineDelay = (i: number) => (phase === "in" ? i * LINE_MS : 0);
  const textDelay = phase === "in" ? steps.length * LINE_MS - 150 : 0;

  return (
    <ol
      ref={ref}
      className="grid gap-y-0 md:grid-cols-2 md:gap-y-12 lg:grid-cols-4 lg:gap-y-0"
      onPointerDown={(e) => (touch.current = e.pointerType !== "mouse")}
      onMouseLeave={() => setHover(null)}
    >
      {steps.map((step, i) => {
        const on = active === i;
        const dim = active !== null && !on;
        const passed = active !== null && i < active; // tramo entero en dorado
        return (
          <li
            key={step.title}
            onMouseEnter={() => !touch.current && setHover(i)}
            className="group relative grid grid-cols-[3.25rem_1fr] gap-x-4 pb-9 last:pb-0 md:block md:pb-0"
          >
            {/* Número editorial (centrado sobre su punto) */}
            <span
              aria-hidden
              className={`block w-12 text-center text-[2rem] font-extralight leading-none tracking-[0.04em] tabular-nums transition-[opacity,color] ${T} lg:text-[2.5rem] lg:w-14 ${
                on ? "text-ivory" : dim ? "text-ivory/35" : "text-ivory/65"
              } ${hidden ? "opacity-0" : "opacity-100"}`}
              style={phase === "in" ? { transitionDuration: "700ms", transitionDelay: `${lineDelay(i) + 120}ms` } : undefined}
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            {/* Línea + punto (escritorio/tablet): tramo horizontal bajo el número; el punto queda bajo su centro */}
            <span aria-hidden className="relative mb-6 mt-5 hidden h-px md:block">
              <span
                className={`absolute inset-0 origin-left transition-transform motion-reduce:transition-none ${i === last ? "bg-gradient-to-r from-white/15 to-transparent" : "bg-white/15"} ${hidden ? "scale-x-0" : "scale-x-100"}`}
                style={{ transitionDuration: `${LINE_MS}ms`, transitionTimingFunction: "linear", transitionDelay: `${lineDelay(i)}ms` }}
              />
              <span
                className={`absolute inset-y-0 left-0 origin-left bg-gold transition-transform ${T} ${passed ? "w-full" : "w-6 lg:w-7"} ${passed || on ? "scale-x-100" : "scale-x-0"}`}
              />
              <Dot on={on} passed={passed} hidden={hidden} delay={phase === "in" ? lineDelay(i) + 80 : 0} className="left-6 lg:left-7" />
            </span>

            {/* Línea + punto (móvil): tramo vertical desde este número hasta el siguiente */}
            <span aria-hidden className="absolute bottom-0 left-6 top-[2.9rem] w-px md:hidden">
              {i < last && (
                <>
                  <span
                    className={`absolute inset-0 origin-top bg-white/15 transition-transform motion-reduce:transition-none ${hidden ? "scale-y-0" : "scale-y-100"}`}
                    style={{ transitionDuration: `${LINE_MS}ms`, transitionTimingFunction: "linear", transitionDelay: `${lineDelay(i)}ms` }}
                  />
                  <span className={`absolute inset-0 origin-top bg-gold transition-transform ${T} ${passed ? "scale-y-100" : "scale-y-0"}`} />
                </>
              )}
              <Dot on={on} passed={passed} hidden={hidden} delay={phase === "in" ? lineDelay(i) + 80 : 0} className="left-0 top-0" />
            </span>

            <div
              className={`transition-[opacity,transform] duration-500 ease-[var(--ease-luxe)] motion-reduce:transition-none max-md:pt-1 md:pr-8 lg:pr-7 ${
                hidden ? "translate-y-1.5 opacity-0" : "translate-y-0 opacity-100"
              }`}
              style={{ transitionDelay: `${textDelay + (phase === "in" ? i * 60 : 0)}ms` }}
            >
              <h3 className="text-lg leading-snug md:text-xl">
                <button
                  type="button"
                  aria-pressed={picked === i}
                  onClick={() => touch.current && setPicked(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFocus(i)}
                  onBlur={() => setFocus(null)}
                  className={`text-left font-normal outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-gold focus-visible:decoration-1 focus-visible:underline-offset-[6px] transition-colors ${T} ${
                    on ? "text-ivory" : dim ? "text-ivory/60" : "text-ivory/90"
                  }`}
                >
                  {step.title}
                </button>
              </h3>
              <p className="mt-2 max-w-[34ch] text-[0.9rem] font-light leading-relaxed text-ivory/60">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
