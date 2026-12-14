import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/images/profile.webp";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { getDict, localePath } from "@/lib/i18n";

/**
 * Contenido de la página /about (antes era una sección de la home; se sacó para no distraer de los servicios).
 * Fuentes: LinkedIn de Luca (Acerca de, Experiencia, Educación) y el contexto del proyecto. No añadir clientes ni cifras
 * que no estén ahí. Las piezas con famosos no van aquí (son para Instagram).
 * Volver a la home es fácil: enlace arriba, logo de la barra y bloque final con dos botones.
 */
const pill = "inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 text-sm tracking-wide transition duration-500";

function BackArrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-1">
      <path d="M13 8H3M7 4 3 8l4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export default function About() {
  const { about, site, lang } = getDict();
  const home = localePath(lang, "/");

  return (
    <>
      {/* Presentación */}
      <section className="relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:px-12 md:pb-24 md:pt-36 lg:px-20">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-white/[0.04] blur-[160px]" />
        <div className="relative mx-auto max-w-[1500px]">
          <Link
            href={home}
            className="group intro-item mb-12 inline-flex min-h-11 items-center gap-3 text-sm tracking-wide text-neutral-400 transition-colors duration-500 hover:text-white md:mb-16"
            style={{ "--intro-delay": "100ms" } as React.CSSProperties}
          >
            <BackArrow />
            {about.back}
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-20">
            <div>
              <p
                className="intro-item flex items-center gap-5 text-[11px] uppercase tracking-[0.32em] text-neutral-200 md:text-xs"
                style={{ "--intro-delay": "150ms" } as React.CSSProperties}
              >
                <span aria-hidden className="h-px w-8 bg-white/45" />
                {about.eyebrow}
              </p>
              <h1 className="intro mt-8 font-serif text-[clamp(3rem,6.4vw,6.5rem)] font-normal leading-[1.02] tracking-[-0.01em]">
                <SplitText text={about.name} step={90} />
              </h1>
              <p className="intro-item mt-4 font-serif text-[clamp(1.4rem,2.4vw,2.1rem)] italic leading-snug text-neutral-300" style={{ "--intro-delay": "500ms" } as React.CSSProperties}>
                {about.role}
              </p>

              <div className="intro-item mt-10 max-w-[62ch] space-y-5 text-lg leading-relaxed text-neutral-300" style={{ "--intro-delay": "700ms" } as React.CSSProperties}>
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>

              <dl className="intro-item mt-12 flex flex-wrap gap-x-16 gap-y-8" style={{ "--intro-delay": "900ms" } as React.CSSProperties}>
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span
                        className="block text-5xl font-extralight tabular-nums md:text-6xl"
                        data-count={f.value.match(/^\d+/)?.[0]}
                        data-suffix={f.value.replace(/^\d+/, "")}
                      >
                        {f.value}
                      </span>
                      <span className="mt-2 block text-neutral-400">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="intro-media relative mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-auto" style={{ "--intro-delay": "300ms" } as React.CSSProperties}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-neutral-900">
                <Image src={portrait} alt={about.portraitAlt} fill preload sizes="(min-width: 1024px) 420px, 92vw" placeholder="blur" className="object-cover grayscale" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lo que aporto */}
      <section className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <SplitText as="h2" className="mb-12 text-[clamp(2.4rem,5vw,4.25rem)] font-extralight leading-[1] md:mb-16" text={about.strengths.title} />
          </Reveal>
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {about.strengths.items.map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 110} className="draw-line pt-6">
                <h3 className="mb-3 text-xl font-light leading-snug">{it.title}</h3>
                <p className="leading-relaxed text-neutral-400">{it.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Experiencia */}
      <section className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <SplitText as="h2" className="mb-10 text-[clamp(2.4rem,5vw,4.25rem)] font-extralight leading-[1] md:mb-14" text={about.experience.title} />
          </Reveal>
          <ol>
            {about.experience.items.map((it) => (
              <Reveal
                as="li"
                key={`${it.company}-${it.period}`}
                className="draw-line grid gap-2 py-7 md:grid-cols-[160px_minmax(0,1fr)_minmax(0,1.1fr)] md:gap-10 md:py-8"
              >
                <p className="text-sm tabular-nums text-neutral-500 md:pt-1.5">{it.period}</p>
                <div>
                  <h3 className="text-xl font-light md:text-2xl">{it.company}</h3>
                  <p className="mt-1 text-neutral-300">{it.role}</p>
                </div>
                <p className="leading-relaxed text-neutral-400 md:pt-1">{it.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Taller, formación e idiomas */}
      <section className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto grid max-w-[1500px] gap-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          <Reveal>
            <h2 className="mb-6 text-3xl font-extralight md:text-4xl">{about.workshop.title}</h2>
            <p className="max-w-[46ch] leading-relaxed text-neutral-400">{about.workshop.text}</p>
            <p className="mt-6 text-sm text-neutral-300">
              <span className="text-neutral-500">{about.workshop.toolsLabel}: </span>
              {about.workshop.tools}
            </p>
          </Reveal>
          <Reveal delay={110}>
            <h2 className="mb-6 text-3xl font-extralight md:text-4xl">{about.training.title}</h2>
            <ul className="space-y-5">
              {about.training.items.map((t) => (
                <li key={t.title}>
                  <p className="text-sm tabular-nums text-neutral-500">{t.period}</p>
                  <p className="mt-1 text-neutral-200">{t.title}</p>
                  <p className="text-sm text-neutral-400">{t.school}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={220}>
            <h2 className="mb-6 text-3xl font-extralight md:text-4xl">{about.languages.title}</h2>
            <p className="max-w-[40ch] leading-relaxed text-neutral-400">{about.languages.text}</p>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              data-track="click_linkedin_about"
              className={`${pill} mt-8 border border-white/20 hover:border-white/60`}
            >
              <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
              </svg>
              {about.linkedinCta}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Cierre: contacto o volver a la home */}
      <section className="relative z-10 overflow-hidden border-t border-white/10 px-5 py-24 sm:px-8 md:px-20 md:py-32">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.035] blur-[150px]" />
        <Reveal className="relative mx-auto max-w-[760px] text-center">
          <SplitText as="h2" className="font-serif text-[clamp(2.6rem,5.5vw,4.75rem)] font-normal leading-[1.05]" text={about.end.title} />
          <p className="mx-auto mt-6 max-w-[46ch] text-lg leading-relaxed text-neutral-400">{about.end.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href={about.end.cta.href} data-track="cta_about_contact" className={`${pill} bg-white text-black hover:bg-neutral-200`}>
              {about.end.cta.label}
            </Link>
            <Link href={home} className={`group ${pill} border border-white/25 hover:border-white/70`}>
              <BackArrow />
              {about.end.back}
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
