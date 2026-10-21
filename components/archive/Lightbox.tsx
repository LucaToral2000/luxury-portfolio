"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import type { ArchiveItem } from "@/content/types";

type Props = {
  labels: { close: string; previous: string; next: string };
  items: ArchiveItem[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
};

export default function Lightbox({ labels: archive, items, index, onIndex, onClose }: Props) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);

  const go = useCallback((dir: 1 | -1) => onIndex((index + dir + items.length) % items.length), [index, items.length, onIndex]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = prev;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex animate-fade-in flex-col bg-black"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-xs tabular-nums tracking-[0.3em] text-neutral-400">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-full border border-white/15 px-5 text-xs uppercase tracking-[0.2em] transition-colors hover:border-white/50"
        >
          {archive.close}
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24" onClick={onClose}>
        <Image
          key={item.id}
          src={item.image}
          alt={item.alt}
          placeholder="blur"
          sizes="(min-width: 768px) 80vw, 100vw"
          quality={90}
          className="max-h-full w-auto animate-fade-in rounded-xl object-contain md:rounded-2xl"
          style={{ maxHeight: "100%" }}
          onClick={(e) => e.stopPropagation()}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label={archive.previous}
          className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/50 md:flex"
        >
          ←
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label={archive.next}
          className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-white/50 md:flex"
        >
          →
        </button>
      </div>

      <div className="flex items-end justify-between gap-6 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-5 md:px-8 md:pb-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-[10px] uppercase tracking-[0.35em] text-neutral-400">{item.brand}</p>
          <h2 className="mb-2 text-2xl font-light md:text-3xl">{item.title}</h2>
          <p className="text-sm leading-relaxed text-neutral-400">{item.description}</p>
        </div>
        <div className="flex shrink-0 gap-2 md:hidden">
          <button type="button" onClick={() => go(-1)} aria-label={archive.previous} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label={archive.next} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15">
            →
          </button>
        </div>
      </div>
    </div>
  );
}
