import Reveal from "@/components/Reveal";
import { getDict } from "@/lib/i18n";

/**
 * Preguntas frecuentes plegadas en un solo desplegable con el título centrado (para no alargar el final de la página).
 * Dentro, cada pregunta se abre por separado. <details> nativo: funciona sin JS y es accesible con teclado.
 */
export default function Faq() {
  const { faq, site } = getDict();

  return (
    <section id="faq" className="relative z-10 border-t border-white/10 px-5 py-16 sm:px-8 md:px-20 md:py-24">
      <Reveal className="mx-auto max-w-[860px]">
        <details className="group/faq">
          <summary className="flex cursor-pointer list-none flex-col items-center gap-6 text-center [&::-webkit-details-marker]:hidden">
            <h2 className="text-[clamp(2.2rem,5vw,3.75rem)] font-extralight leading-[1.05]">{faq.title}</h2>
            <span
              aria-hidden
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 transition-colors duration-500 group-hover/faq:border-white/60"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-500 group-open/faq:rotate-180">
                <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </span>
          </summary>

          <div className="mt-12 md:mt-14">
            {faq.items.map((item) => (
              <details key={item.q} className="group border-t border-white/10 last-of-type:border-b">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-light md:text-xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span aria-hidden className="relative h-3 w-3 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-3 bg-white/70" />
                    <span className="absolute left-0 top-1/2 h-px w-3 rotate-90 bg-white/70 transition-transform duration-500 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 leading-relaxed text-neutral-400">{item.a}</p>
              </details>
            ))}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-white/10 p-7 md:p-8">
              <div>
                <p className="mb-1 text-xl font-light">{faq.moreTitle}</p>
                <p className="text-neutral-400">{faq.moreText}</p>
              </div>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-track="click_linkedin_faq"
                className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-sm tracking-wide text-black transition duration-500 hover:bg-neutral-200"
              >
                {faq.moreCta}
              </a>
            </div>
          </div>
        </details>
      </Reveal>
    </section>
  );
}
