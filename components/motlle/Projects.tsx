import Image from "next/image";
import type { Collage } from "@/content/motlle/projects";
import type { MotlleDictionary } from "@/content/motlle/types";

/**
 * 03 — Projects. Unas pocas imágenes de collage de producto, una debajo de otra.
 * PROVISIONAL: la composición definitiva se decide cuando existan los collages (número y proporciones).
 * Sin collages no se pinta nada (y el menú oculta el enlace, ver app/[lang]/launch/page.tsx).
 */
export default function Projects({ index, d, collages }: { index: string; d: MotlleDictionary; collages: Collage[] }) {
  if (collages.length === 0) return null;
  const t = d.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="m-wrap pb-24 md:pb-32 lg:pb-40">
      <div className="flex items-center gap-4">
        <p className="m-label shrink-0">
          {index} — {t.label}
        </p>
        <span aria-hidden className="h-px flex-1 bg-[var(--m-line)]" />
      </div>
      <div className="m-grid mt-8 gap-y-6 md:mt-10 lg:items-end">
        <h2 id="projects-title" className="m-h2 col-span-4 md:col-span-7 lg:col-span-6">
          {t.title}
        </h2>
        <p className="m-body col-span-4 text-ink/75 md:col-span-8 lg:col-span-4 lg:col-start-9">{t.intro}</p>
      </div>
      <div className="mt-14 space-y-[var(--m-gutter)] md:mt-20">
        {collages.map((c) => (
          <Image
            key={c.id}
            src={c.src}
            alt={c.alt[d.lang]}
            sizes="(min-width: 1600px) 1504px, 100vw"
            placeholder="blur"
            className="h-auto w-full"
          />
        ))}
      </div>
    </section>
  );
}
