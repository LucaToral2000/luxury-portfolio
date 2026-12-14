import type { ImageSlot } from "./types";

/**
 * Huecos de imagen de MOTLLE. Solo fotos reales de Luca: nada generado, de stock ni de otras marcas sin permiso.
 * ID = sección-categoría-número. Al sustituir: añadir `src` (import estático desde assets/motlle/) y revisar el alt.
 */
export const images = {
  heroMain: {
    id: "HERO-PRODUCT-01",
    ratio: "16:9",
    category: "product",
    brief: "Real jewellery or physical samples on the bench: metal pieces next to their resin prototypes. Natural light, warm white or bone background.",
  },
  procTech: {
    id: "PROC-TECH-01",
    ratio: "4:3",
    category: "technical",
    brief: "Production CAD screenshot with dimensions, or a printed technical drawing next to the part. Neutral background.",
  },
  procWorkshop: {
    id: "PROC-WORKSHOP-01",
    ratio: "4:5",
    category: "workshop",
    brief: "Hands filing or polishing a cast sample at the jeweller's bench. Close crop, tools visible, natural light.",
  },
  studioWorkshop: {
    id: "STUDIO-WORKSHOP-01",
    ratio: "3:2",
    category: "workshop",
    brief: "The jeweller's bench in Barcelona: tools, pieces in progress, resin prototypes. Wide shot, no faces needed.",
  },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof images;
