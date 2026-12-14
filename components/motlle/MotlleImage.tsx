import Image from "next/image";
import type { ImageSlot, Ratio } from "@/content/motlle/types";

const ratioCss: Record<Ratio, string> = {
  "16:9": "16 / 9",
  "3:2": "3 / 2",
  "4:3": "4 / 3",
  "4:5": "4 / 5",
  "1:1": "1 / 1",
};

type Props = {
  slot: ImageSlot;
  alt: string;
  /** Texto del hueco mientras no hay foto ("Photograph pending") */
  pendingLabel: string;
  /** Atributo sizes de next/image (ancho real que ocupa la imagen en cada pantalla) */
  sizes: string;
  priority?: boolean;
  /** Ignora la proporción del hueco y llena el contenedor (para recortes editoriales) */
  fill?: boolean;
  className?: string;
};

/**
 * Foto de MOTLLE o, si aún no existe, un hueco con marco técnico: ID, proporción, categoría y qué foto hace falta.
 * El hueco ocupa exactamente lo mismo que ocupará la foto: no hay saltos de maquetación al sustituirla.
 */
export default function MotlleImage({ slot, alt, pendingLabel, sizes, priority, fill, className = "" }: Props) {
  const style = fill ? undefined : { aspectRatio: ratioCss[slot.ratio] };

  if (slot.src) {
    return (
      <div className={`relative overflow-hidden ${fill ? "h-full w-full" : ""} ${className}`} style={style}>
        <Image
          src={slot.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      data-placeholder={slot.id}
      className={`m-ph ${slot.category === "product" ? "m-ph-product" : ""} flex flex-col justify-between p-4 sm:p-5 ${fill ? "h-full w-full" : ""} ${className}`}
      style={style}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1 pl-5 pt-1">
        <span className="m-label text-ink">{slot.id}</span>
        <span className="m-label">
          {slot.ratio} · {slot.category}
        </span>
      </div>
      <div className="max-w-[46ch] pb-1 pr-5">
        <p className="m-label mb-1.5 text-copper">{pendingLabel}</p>
        <p className="text-[0.8125rem] leading-snug text-ink/75">{slot.brief}</p>
      </div>
    </div>
  );
}
