import OneFileBackdrop from "@/components/OneFileBackdrop";
import OneFileSelector from "@/components/OneFileSelector";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { getDict } from "@/lib/i18n";

/**
 * La pieza central de la home: el mismo archivo, del concepto al packshot.
 * LAYOUT "backdrop" = prueba del 7-12-2026 (foto de fondo a sección completa + barra de títulos en el centro).
 * LAYOUT "classic"  = versión anterior (lista de fases a la izquierda + tarjeta cuadrada a la derecha).
 */
const LAYOUT: "backdrop" | "classic" = "backdrop";

export default function OneFile() {
  const { oneFile } = getDict();

  if (LAYOUT === "backdrop") {
    return (
      <section className="relative z-10 border-t border-white/10">
        <OneFileBackdrop stages={oneFile.stages} title={oneFile.title} text={oneFile.text} nextImage={oneFile.nextImage} />
      </section>
    );
  }

  return (
    <section className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="mb-12 max-w-[720px] md:mb-16">
          <SplitText as="h2" className="text-[clamp(2.4rem,5vw,4.25rem)] font-extralight leading-[1]" text={oneFile.title} />
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-neutral-400">{oneFile.text}</p>
        </Reveal>
        <Reveal>
          <OneFileSelector stages={oneFile.stages} label={oneFile.title} nextImage={oneFile.nextImage} />
        </Reveal>
      </div>
    </section>
  );
}
