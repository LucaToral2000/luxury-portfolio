"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Dictionary } from "@/content/types";
import Lightbox from "./Lightbox";

export default function ArchiveGallery({ archive }: { archive: Dictionary["archive"] }) {
  const [filter, setFilter] = useState<string>(archive.all);
  const [active, setActive] = useState<number | null>(null);

  // Marcas con 3 o más piezas → filtro propio; el resto va a "Other".
  const brands = useMemo(() => {
    const counts = new Map<string, number>();
    archive.items.forEach((i) => counts.set(i.brand, (counts.get(i.brand) ?? 0) + 1));
    return [...counts.entries()].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([b]) => b);
  }, [archive.items]);

  const other = "Other";
  const items = useMemo(() => {
    if (filter === archive.all) return archive.items;
    if (filter === other) return archive.items.filter((i) => !brands.includes(i.brand));
    return archive.items.filter((i) => i.brand === filter);
  }, [filter, archive.items, archive.all, brands]);

  const filters = [archive.all, ...brands, other];

  return (
    <>
      <div role="toolbar" aria-label="Filter by brand" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 md:mb-14 [&::-webkit-scrollbar]:hidden">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`min-h-10 shrink-0 rounded-full border px-4 text-xs uppercase tracking-[0.2em] transition-colors duration-500 ${
              filter === f ? "border-white bg-white text-black" : "border-white/15 text-neutral-400 hover:border-white/40 hover:text-white"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="columns-2 gap-3 sm:gap-4 md:columns-2 md:gap-6 xl:columns-3 2xl:columns-4">
        {items.map((item, index) => (
          <li key={item.id} className="mb-3 break-inside-avoid sm:mb-4 md:mb-6">
            <button
              type="button"
              onClick={() => setActive(index)}
              aria-label={`${archive.open}: ${item.title}`}
              className="group relative block w-full overflow-hidden rounded-xl bg-neutral-950 text-left md:rounded-2xl"
            >
              <Image
                src={item.image}
                alt={item.alt}
                placeholder="blur"
                {...(index < 2 ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
                sizes="(min-width: 1536px) 25vw, (min-width: 1280px) 33vw, 50vw"
                className="h-auto w-full transition duration-700 ease-luxe group-hover:scale-[1.04] group-hover:brightness-110"
              />
              <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block" />
              <div className="absolute inset-x-0 bottom-0 hidden translate-y-6 p-8 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:block">
                <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-neutral-400">{item.brand}</p>
                <h2 className="mb-3 text-2xl font-light">{item.title}</h2>
                <p className="text-sm leading-relaxed text-neutral-300">{item.description}</p>
              </div>
            </button>
            {/* En móvil el título se ve siempre debajo de la imagen */}
            <div className="px-1 pt-2 md:hidden">
              <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">{item.brand}</p>
              <p className="text-sm font-light leading-snug text-neutral-200">{item.title}</p>
            </div>
          </li>
        ))}
      </ul>

      {active !== null && <Lightbox labels={{ close: archive.close, previous: archive.previous, next: archive.next }} items={items} index={active} onIndex={setActive} onClose={() => setActive(null)} />}
    </>
  );
}
