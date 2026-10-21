import Image from "next/image";
import heroRing from "@/assets/images/hero-ring.webp";
import MagneticButton from "@/components/MagneticButton";
import Parallax from "@/components/Parallax";
import { dict } from "@/content/en";

export default function Hero() {
  const { hero } = dict;

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 md:px-20 md:pb-0 md:pt-0">
      {/* Glows: grandes y animados en escritorio, ligeros en móvil */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-white/[0.06] blur-[100px] md:-right-[200px] md:-top-[300px] md:h-[900px] md:w-[900px] md:animate-pulse md:bg-white/5 md:blur-[220px]" />
        <div className="absolute -bottom-[400px] -left-[200px] hidden h-[700px] w-[700px] rounded-full bg-white/[0.03] blur-[200px] md:block" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1500px]">
        <div className="grid items-center gap-6 md:grid-cols-2 md:gap-0">
          <div className="animate-fade-in">
            <p className="mb-6 text-[10px] uppercase tracking-[0.4em] text-neutral-400 sm:text-xs sm:tracking-[0.45em] md:mb-8">
              {hero.eyebrow}
            </p>

            <h1 className="mb-8 text-[clamp(4rem,19vw,8rem)] font-extralight leading-[0.9] tracking-tight md:mb-10">
              {hero.firstName}
              <br />
              {hero.lastName}
            </h1>

            <p className="mb-6 max-w-[560px] text-lg leading-relaxed text-neutral-300 md:text-xl">{hero.lead}</p>

            <p className="mb-10 text-xs uppercase tracking-[0.25em] text-neutral-400 md:mb-14">{hero.current}</p>

            <div className="flex flex-wrap gap-4 sm:gap-6">
              <MagneticButton>
                <a
                  href={hero.primaryCta.href}
                  className="inline-flex min-h-12 items-center rounded-full border border-white/20 px-7 text-sm tracking-wide transition duration-500 hover:border-white/50 sm:px-8"
                >
                  {hero.primaryCta.label}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={hero.secondaryCta.href}
                  className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-sm tracking-wide text-black transition duration-500 hover:bg-neutral-200 sm:px-8"
                >
                  {hero.secondaryCta.label}
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div aria-hidden className="absolute h-[280px] w-[280px] rounded-full bg-white/10 opacity-30 blur-[90px] md:h-[500px] md:w-[500px] md:blur-[140px]" />
            <Parallax speed={-0.08} className="w-full">
              <Image
                src={heroRing}
                alt={hero.imageAlt}
                preload
                fetchPriority="high"
                quality={90}
                sizes="(min-width: 768px) 700px, 80vw"
                className="relative z-10 mx-auto w-[78%] max-w-[700px] animate-hero-float object-contain md:w-full md:translate-x-10 md:translate-y-24"
              />
            </Parallax>
          </div>
        </div>
      </div>

      <div aria-hidden className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
        <div className="h-20 w-px bg-gradient-to-b from-white/0 via-white/40 to-white/0" />
      </div>
    </section>
  );
}
