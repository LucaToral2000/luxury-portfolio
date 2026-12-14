"use client";

import { createContext, useRef, useState, type ReactNode } from "react";

type Tab = { id: string; n: string; label: string };

/** Dice a lo que va dentro de un panel si su pestaña está activa (p. ej. el visor 3D solo carga y pinta entonces). */
export const PanelActive = createContext(true);

/**
 * Pestañas de la sección de ofertas. Los dos paneles ocupan la misma celda de la rejilla, así la sección
 * mide siempre lo mismo y no salta al cambiar de pestaña; el inactivo se funde y queda `inert` (fuera del foco
 * y de los lectores de pantalla). Teclado: flechas izquierda/derecha, Inicio y Fin (patrón WAI-ARIA Tabs).
 */
export default function OfferTabs({ label, tabs, panels }: { label: string; tabs: Tab[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const go = (i: number) => {
    const n = (i + tabs.length) % tabs.length;
    setActive(n);
    refs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="mb-10 flex gap-8 border-b border-white/10 md:mb-12 md:gap-12">
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(i + 1);
                else if (e.key === "ArrowLeft") go(i - 1);
                else if (e.key === "Home") go(0);
                else if (e.key === "End") go(tabs.length - 1);
                else return;
                e.preventDefault();
              }}
              data-track={`tab_${t.id}`}
              className={`relative -mb-px flex items-baseline gap-3 pb-4 text-left text-lg font-light outline-none transition-colors duration-300 focus-visible:text-ivory md:text-2xl ${
                on ? "text-ivory" : "text-neutral-500 hover:text-neutral-300"
              }`}
            >
              <span className={`text-sm tabular-nums tracking-[0.12em] transition-colors duration-300 ${on ? "text-gold" : "text-neutral-600"}`}>{t.n}</span>
              {t.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-px origin-left bg-gold transition-transform duration-500 ease-[var(--ease-luxe)] motion-reduce:transition-none ${on ? "scale-x-100" : "scale-x-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div className="grid">
        {panels.map((panel, i) => {
          const on = i === active;
          return (
            <div
              key={tabs[i].id}
              role="tabpanel"
              id={`panel-${tabs[i].id}`}
              aria-labelledby={`tab-${tabs[i].id}`}
              inert={!on}
              className={`[grid-area:1/1] transition-opacity duration-500 ease-[var(--ease-luxe)] motion-reduce:transition-none ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <PanelActive.Provider value={on}>{panel}</PanelActive.Provider>
            </div>
          );
        })}
      </div>
    </div>
  );
}
