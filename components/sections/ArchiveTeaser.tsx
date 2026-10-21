import Link from "next/link";
import Reveal from "@/components/Reveal";
import { dict } from "@/content/en";

export default function ArchiveTeaser() {
  const t = dict.archiveTeaser;

  return (
    <section className="relative z-10 border-t border-white/10 px-5 py-28 sm:px-8 md:px-20 md:py-40">
      <Reveal>
        <Link href="/archive" className="group mx-auto block max-w-5xl text-center transition-transform duration-500 hover:-translate-y-1">
          <p className="text-[clamp(5rem,22vw,8.75rem)] font-extralight leading-none tracking-tight">{t.number}</p>

          <h2 className="mt-6 text-2xl font-light uppercase leading-tight tracking-[0.3em] md:text-4xl md:tracking-[0.35em]">
            {t.titleTop}
            <br />
            {t.titleBottom}
          </h2>

          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-neutral-400 md:mt-10 md:text-lg">{t.text}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-neutral-500">{t.note}</p>

          <span className="mt-12 flex items-center justify-center gap-5 text-sm uppercase tracking-[0.35em] text-white md:mt-14">
            <span aria-hidden className="h-px w-12 bg-white/30 transition-all duration-500 group-hover:w-24 md:w-16" />
            {t.cta}
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-x-2">
              →
            </span>
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
