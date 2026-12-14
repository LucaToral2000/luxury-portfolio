import AmbientVideo from "@/components/AmbientVideo";
import Reveal from "@/components/Reveal";
import ServicesExplorer from "@/components/ServicesExplorer";
import SplitText from "@/components/SplitText";
import poster from "@/assets/images/services-ambient-poster.webp";
import { toolRail } from "@/content/tools";
import { getDict } from "@/lib/i18n";

/**
 * Services: "Editorial Tool Rail + Ambient Film".
 * Fondo: vídeo macro de un engaste en oro (Pexels, ver _source/services/VIDEO-LICENSE.md) muy oscurecido,
 * con más sombra en la zona de los textos (izquierda) y los reflejos asomando al centro y a la derecha.
 */
export default function Services() {
  const { services } = getDict();

  return (
    <section id="services" className="relative z-10 overflow-hidden border-t border-white/10 px-5 py-16 sm:px-8 md:px-20 md:py-24">
      <AmbientVideo src="/video/services/services-ambient.mp4" poster={poster} className="opacity-60 saturate-[0.85] md:opacity-70" />
      {/* Máscaras: negro arriba/abajo para fundir con las secciones vecinas, y más oscuro bajo los textos */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#000_0%,rgba(0,0,0,0.55)_22%,rgba(0,0,0,0.55)_78%,#000_100%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.78)_42%,rgba(0,0,0,0.32)_72%,rgba(0,0,0,0.5)_100%)] max-md:bg-[linear-gradient(180deg,rgba(0,0,0,0.7),rgba(0,0,0,0.82))]"
      />
      {/* Resplandor cálido muy suave */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_72%_45%,rgba(179,154,119,0.10),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1500px]">
        <Reveal className="mb-10 text-center md:mb-14">
          <SplitText as="h2" className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-extralight leading-[1]" text={services.title} />
        </Reveal>

        <Reveal delay={120}>
          <ServicesExplorer
            services={services.items.map(({ key, title, text }) => ({ key, title, text }))}
            tools={toolRail}
            toolsLabel={services.toolsLabel}
            hint={services.hint}
            usedIn={services.usedIn}
          />
        </Reveal>
      </div>
    </section>
  );
}
