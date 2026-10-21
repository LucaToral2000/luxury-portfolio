"use client";

import Image from "next/image";
import { useState } from "react";
import type { WorkItem } from "@/content/types";

type Props = { item: WorkItem; hintShow: string; hintHide: string };

/**
 * Card de trabajo: imagen principal y, al pasar el ratón (o al tocar en móvil), la pieza en detalle.
 */
export default function WorkCard({ item, hintShow, hintHide }: Props) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <figure className="group relative aspect-square overflow-hidden rounded-[28px] border border-white/10 bg-neutral-950 md:rounded-[40px]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, 92vw"
        placeholder="blur"
        className="h-full w-full object-cover transition duration-[1800ms] ease-luxe group-hover:scale-105"
      />
      <Image
        src={item.detail}
        alt={item.detailAlt}
        sizes="(min-width: 1280px) 580px, (min-width: 768px) 46vw, 92vw"
        className={`absolute inset-0 h-full w-full object-cover transition duration-[1800ms] ease-luxe group-hover:scale-105 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 ${
          showDetail ? "opacity-100" : "opacity-0"
        }`}
      />
      <div aria-hidden className="absolute inset-0 bg-black/20 transition duration-[1600ms] group-hover:bg-black/10" />
      <div aria-hidden className="shine" />

      <figcaption className="absolute inset-x-4 bottom-4 z-20 md:inset-x-auto md:bottom-8 md:left-8">
        <span className="inline-flex flex-col rounded-2xl bg-black/45 px-4 py-2.5 backdrop-blur-sm md:rounded-full md:px-5 md:py-3">
          <span className="text-base font-light tracking-wide text-white md:text-xl">{item.title}</span>
          <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-300 md:hidden">{item.subtitle}</span>
        </span>
      </figcaption>

      {/* Toque en móvil (en escritorio también funciona con clic/teclado) */}
      <button
        type="button"
        onClick={() => setShowDetail((v) => !v)}
        aria-pressed={showDetail}
        aria-label={`${item.title}: ${showDetail ? hintHide : hintShow}`}
        className="absolute inset-0 z-10 cursor-pointer rounded-[inherit]"
      >
        <span className="absolute right-4 top-4 rounded-full bg-black/45 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-neutral-200 backdrop-blur-sm [@media(hover:hover)_and_(pointer:fine)]:hidden">
          {showDetail ? hintHide : hintShow}
        </span>
      </button>
    </figure>
  );
}
