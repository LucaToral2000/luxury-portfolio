import MarqueeStart from "@/components/MarqueeStart";
import { getDict } from "@/lib/i18n";

/**
 * Banner de marcas en movimiento continuo. Empieza quieto con Pandora, Two Jeys y D'Or Joiers (las tres primeras de
 * content → brands.items) y se pone en marcha cuando se ve entero (components/MarqueeStart.tsx).
 * Logos: dejar el archivo (SVG o WebP a 2× la altura mostrada; el PNG original va a _source/brands/) en public/images/brands/ y poner la ruta en content/en.ts → brands.items[].logo.
 * Se muestran en blanco (filtro) para que todos tengan el mismo peso visual. Sin logo, se ve el nombre.
 */
export default function BrandMarquee() {
  const { brands } = getDict();

  const row = (hidden: boolean) => (
    // pl: margen inicial para que la primera marca no quede bajo el difuminado de la izquierda
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center pl-[5vw]">
      {brands.items.map((b) => (
        <li key={b.name} className="flex h-20 items-center px-8 md:px-16">
          {b.logo ? (
            // lazy: están bajo la primera pantalla; sin él, React los precarga en <head> y compiten con el póster del visor (LCP).
            // eslint-disable-next-line @next/next/no-img-element -- logos estáticos (SVG/WebP), sin optimización necesaria
            <img
              src={b.logo}
              loading="lazy"
              decoding="async"
              alt={hidden ? "" : b.name}
              style={{ "--h": `${b.height ?? 36}px` } as React.CSSProperties}
              className="h-[calc(var(--h)*0.7)] w-auto max-w-none opacity-80 brightness-0 invert transition-opacity duration-500 hover:opacity-100 md:h-[var(--h)]"
            />
          ) : (
            <span className="whitespace-nowrap text-2xl font-normal tracking-tight text-neutral-200 md:text-4xl">{b.name}</span>
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label={brands.label} className="relative z-10 border-y border-white/10 py-10 md:py-16">
      <MarqueeStart>
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </MarqueeStart>
    </section>
  );
}
