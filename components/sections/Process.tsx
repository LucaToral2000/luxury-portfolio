import ProcessSteps from "@/components/ProcessSteps";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { getDict } from "@/lib/i18n";

/**
 * "Working together" (Editorial + Precision): título a la izquierda (≈28 %) y las cuatro etapas a la derecha,
 * con números editoriales y una línea fina con un punto por etapa (components/ProcessSteps.tsx).
 * Tablet: título arriba y etapas en 2 × 2. Móvil: etapas en vertical.
 */
export default function Process() {
  const { process } = getDict();

  return (
    <section id="process" className="relative z-10 border-t border-white/10 px-5 py-16 sm:px-8 md:px-20 md:py-24">
      <div className="mx-auto grid max-w-[1500px] gap-10 md:gap-14 lg:grid-cols-[minmax(0,25%)_minmax(0,1fr)] lg:gap-10">
        <Reveal>
          <SplitText
            as="h2"
            className="max-w-[9ch] text-[clamp(2.4rem,4.6vw,4rem)] font-extralight leading-[1] tracking-[-0.01em]"
            text={process.title}
          />
        </Reveal>
        <ProcessSteps steps={process.steps} />
      </div>
    </section>
  );
}
