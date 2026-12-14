"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Props = {
  labels: { open: string; close: string; nav: string };
  links: { label: string; href: string }[];
  /** Pie del panel (cita + idioma), renderizado en servidor */
  children: ReactNode;
};

/** Menú móvil: panel a pantalla completa bajo la cabecera. Escape o un enlace lo cierran. */
export default function MobileMenu({ labels, links, children }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="m-label -mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-ink"
      >
        <span>{open ? labels.close : labels.open}</span>
        <span aria-hidden className="relative block h-2.5 w-4">
          <span
            className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-300 ${open ? "top-1 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 h-px w-4 bg-ink transition-transform duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`}
          />
        </span>
      </button>

      <div
        id={id}
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto border-t border-[var(--m-line)] bg-bone"
      >
        <nav aria-label={labels.nav} className="m-wrap flex min-h-full flex-col justify-between gap-10 py-8">
          <ol className="border-t border-[var(--m-line)]">
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-[var(--m-line)]">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 py-4 text-ink"
                >
                  <span className="m-label w-6">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-[family-name:var(--font-display)] text-[2.5rem] leading-none">{l.label}</span>
                </a>
              </li>
            ))}
          </ol>
          {children}
        </nav>
      </div>
    </div>
  );
}
