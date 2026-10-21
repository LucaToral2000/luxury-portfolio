import Image from "next/image";
import portrait from "@/assets/images/profile.webp";
import Reveal from "@/components/Reveal";
import { dict } from "@/content/en";

export default function About() {
  const { about } = dict;

  return (
    <section id="about" className="relative z-10 border-t border-white/10 px-5 pb-24 pt-24 sm:px-8 md:px-20 md:pb-40 md:pt-32">
      <div className="mx-auto grid max-w-[1400px] items-start gap-14 md:grid-cols-2 md:gap-24">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-neutral-400">{about.eyebrow}</p>
          <h2 className="mb-10 text-[clamp(2.75rem,10vw,4.5rem)] font-extralight leading-[0.95] md:mb-12">{about.title}</h2>
          <div className="max-w-[700px] space-y-6 text-base leading-relaxed text-neutral-400 md:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="relative mx-auto aspect-[4/5] max-w-[560px] overflow-hidden rounded-[28px] bg-neutral-900 md:max-w-none md:rounded-[40px]">
            <Image
              src={portrait}
              alt={about.portraitAlt}
              fill
              sizes="(min-width: 768px) 46vw, 92vw"
              placeholder="blur"
              className="object-cover grayscale transition duration-[1800ms] hover:scale-[1.04] hover:grayscale-0"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
