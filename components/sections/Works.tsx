import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import { dict } from "@/content/en";

export default function Works() {
  const { works } = dict;

  return (
    <section id="works" className="relative z-10 border-t border-white/10 px-5 pb-24 pt-24 sm:px-8 md:px-20 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <h2 className="mb-14 text-center text-3xl font-semibold uppercase tracking-[0.15em] md:mb-20 md:text-5xl">
            {works.title}
          </h2>
        </Reveal>

        <div className="space-y-20 md:space-y-28">
          {works.groups.map((group) => (
            <div key={group.title}>
              <Reveal>
                <h3 className="mb-6 text-center text-sm font-light uppercase tracking-[0.18em] text-neutral-400 md:mb-8 md:text-xl">
                  {group.title}
                </h3>
              </Reveal>
              <div className="grid gap-6 md:grid-cols-2 md:gap-10">
                {group.items.map((item, i) => (
                  <Reveal key={item.id} delay={i * 120}>
                    <WorkCard item={item} hintShow={works.touchHintShow} hintHide={works.touchHintHide} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
