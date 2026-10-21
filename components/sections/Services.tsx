import Image from "next/image";
import Reveal from "@/components/Reveal";
import { dict } from "@/content/en";

export default function Services() {
  const { services } = dict;

  return (
    <section id="services" className="relative z-10 border-t border-white/10 px-5 pb-24 pt-24 sm:px-8 md:px-20 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-16 max-w-[900px] md:mb-28">
          <p className="mb-6 text-xs uppercase tracking-[0.45em] text-neutral-400 md:mb-8">{services.eyebrow}</p>
          <h2 className="mb-8 text-[clamp(2.75rem,10vw,4.5rem)] font-extralight leading-[0.95] md:mb-10">{services.title}</h2>
          <p className="max-w-[800px] text-lg leading-relaxed text-neutral-400 md:text-xl">{services.text}</p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-neutral-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {services.availability}
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 md:gap-12">
          {services.items.map((service, i) => (
            <Reveal key={service.number} delay={(i % 2) * 120}>
              <article className="h-full overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.02] transition-all duration-700 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.04] md:rounded-[32px]">
                <div className="relative h-[200px] overflow-hidden bg-neutral-900 md:h-[220px]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 768px) 46vw, 92vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <div className="p-7 md:p-10">
                  <p className="mb-5 text-sm text-neutral-400 md:mb-6">{service.number}</p>
                  <h3 className="mb-4 text-2xl font-extralight md:mb-6 md:text-3xl">{service.title}</h3>
                  <p className="leading-relaxed text-neutral-400">{service.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
