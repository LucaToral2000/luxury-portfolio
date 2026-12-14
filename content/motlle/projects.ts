import type { StaticImageData } from "next/image";
import type { Ratio } from "./types";

/**
 * Projects (decisión 08-12-2026): sin fichas por marca ni casos de estudio. Unas pocas imágenes, cada una un
 * collage de producto preparado por Luca. Ni el número ni las proporciones están decididos: se ajusta la
 * maquetación cuando existan las imágenes. Mientras la lista esté vacía, la sección y su enlace del menú no se ven.
 *
 * Para añadir una: copiar el collage a assets/motlle/projects/, importarlo aquí y añadir la entrada
 * (solo con material que Luca haya aprobado para publicar).
 */
export type Collage = {
  id: string;
  ratio: Ratio;
  src: StaticImageData;
  alt: { en: string; es: string };
};

export const collages: Collage[] = [];
