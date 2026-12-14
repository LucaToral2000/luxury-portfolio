"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";

type Key = string;
type ServiceItem = { key: Key; title: string; text: string };
type ToolItem = { id: string; name: string; logo: StaticImageData; services: Key[]; wide?: boolean; chip?: boolean };

type Props = {
  services: ServiceItem[];
  tools: ToolItem[];
  toolsLabel: string;
  hint: string;
  usedIn: string;
};

/** Qué está activo: un servicio (resalta sus herramientas) o una herramienta (resalta sus servicios). */
type Focus = { kind: "service"; key: Key } | { kind: "tool"; id: string } | null;

const EASE = "transition-[opacity,color,background-color,border-color,filter] duration-300 ease-[var(--ease-luxe)]";

/**
 * Services: cuatro filas editoriales (izquierda) + lateral de herramientas con sus logos (derecha).
 * La relación funciona en los dos sentidos: servicio → herramientas y herramienta → servicios.
 * Hover = vista previa; clic / toque / Enter / Espacio = selección que se mantiene hasta elegir otra cosa.
 * Nada se oculta: lo no relacionado solo baja de intensidad. El estado activo también se marca con
 * una línea (no solo con color) y con aria-pressed.
 */
export default function ServicesExplorer({ services, tools, toolsLabel, hint, usedIn }: Props) {
  const [hover, setHover] = useState<Focus>(null);
  const [selected, setSelected] = useState<Focus>(null);
  const focus = hover ?? selected;

  const toolOn = (t: ToolItem) =>
    !focus ? null : focus.kind === "service" ? t.services.includes(focus.key) : focus.id === t.id;
  const serviceOn = (s: ServiceItem) =>
    !focus
      ? null
      : focus.kind === "service"
        ? focus.key === s.key
        : !!tools.find((t) => t.id === focus.id)?.services.includes(s.key);

  const titleOf = (k: Key) => services.find((s) => s.key === k)?.title ?? k;
  const isSel = (f: NonNullable<Focus>) =>
    selected?.kind === "service" && f.kind === "service"
      ? selected.key === f.key
      : selected?.kind === "tool" && f.kind === "tool"
        ? selected.id === f.id
        : false;

  return (
    <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(15rem,30%)] md:gap-0" onMouseLeave={() => setHover(null)}>
      {/* Servicios */}
      <ol className="md:pr-12 lg:pr-16">
        {services.map((s, i) => {
          const on = serviceOn(s);
          const f = { kind: "service", key: s.key } as const;
          return (
            <li
              key={s.key}
              onMouseEnter={() => setHover(f)}
              className={`group relative border-t border-white/10 last:border-b ${EASE} ${on ? "bg-white/[0.035]" : ""} ${on === false ? "opacity-55" : ""}`}
            >
              {/* Línea de estado: marca lo activo sin depender del color */}
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 w-px origin-top bg-gold transition-transform duration-300 ease-[var(--ease-luxe)] ${on ? "scale-y-100" : "scale-y-0"}`}
              />
              <div className="grid grid-cols-[2.75rem_1fr] gap-x-3 px-4 py-5 sm:grid-cols-[3.5rem_1fr] sm:px-5 md:py-6">
                <span aria-hidden className="pt-1 text-sm tabular-nums tracking-[0.12em] text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-light leading-snug sm:text-xl">
                    <button
                      type="button"
                      aria-pressed={isSel(f)}
                      onClick={() => setSelected(f)}
                      onFocus={() => setHover(f)}
                      onBlur={() => setHover(null)}
                      className={`text-left outline-none after:absolute after:inset-0 after:content-[''] focus-visible:underline focus-visible:decoration-gold focus-visible:underline-offset-8 ${EASE} ${on ? "text-ivory" : "text-neutral-100"}`}
                    >
                      {s.title}
                    </button>
                  </h3>
                  <p className="mt-1.5 max-w-[56ch] text-sm leading-relaxed text-neutral-400">{s.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Lateral de herramientas */}
      <div className="md:border-l md:border-white/10 md:pl-10 lg:pl-12">
        <h3 id="tool-rail-label" className="text-xs tracking-[0.14em] text-neutral-400">
          {toolsLabel}
        </h3>
        <p className="mt-1.5 text-xs leading-relaxed text-neutral-500">{hint}</p>
        <ul aria-labelledby="tool-rail-label" className="mt-5 grid grid-cols-6 gap-x-1 gap-y-1 md:mt-6 md:gap-x-2">
          {tools.map((t) => {
            const on = toolOn(t);
            const f = { kind: "tool", id: t.id } as const;
            // Escritorio: 3 por fila; las dos impresoras (última fila) quedan centradas. Móvil: 6 por fila.
            const pos = t.id === "anycubic" ? "md:col-start-2" : "";
            const label = `${t.name}. ${usedIn}: ${t.services.map(titleOf).join(", ")}`;
            return (
              <li
                key={t.id}
                className={`${t.wide ? "col-span-6" : "col-span-1 md:col-span-2"} ${pos}`}
                onMouseEnter={() => setHover(f)}
              >
                <button
                  type="button"
                  aria-pressed={isSel(f)}
                  aria-label={label}
                  onClick={() => setSelected(f)}
                  onFocus={() => setHover(f)}
                  onBlur={() => setHover(null)}
                  className={`group/tool relative flex w-full flex-col items-center justify-center rounded-2xl outline-none focus-visible:ring-1 focus-visible:ring-white/50 ${t.wide ? "h-12" : "h-14 md:h-[4.5rem]"} ${EASE} ${
                    on === false ? "opacity-30 saturate-[0.4]" : on ? "opacity-100" : "opacity-85"
                  }`}
                >
                  <span
                    className={`flex items-center justify-center ${t.chip ? "rounded-xl bg-[#ece7e2] p-1.5" : ""} ${t.wide ? "h-4 sm:h-[18px]" : "h-8 w-8 md:h-10 md:w-10"}`}
                  >
                    <Image src={t.logo} alt="" sizes="96px" className={`h-full w-auto object-contain ${t.wide ? "" : "max-w-full"}`} />
                  </span>
                  {/* Marca de activo (además del brillo) */}
                  <span
                    aria-hidden
                    className={`absolute bottom-0.5 h-px w-5 bg-ivory transition-opacity duration-300 ${on ? "opacity-70" : "opacity-0"}`}
                  />
                  {/* Tooltip discreto: solo con ratón o foco */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -top-7 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/80 px-2.5 py-1 text-[11px] text-neutral-200 opacity-0 transition-opacity duration-200 group-hover/tool:opacity-100 group-focus-visible/tool:opacity-100"
                  >
                    {t.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
