import type { StaticImageData } from "next/image";
import type { Locale } from "@/content/types";

/** Proporciones previstas para las fotos de MOTLLE */
export type Ratio = "16:9" | "3:2" | "4:3" | "4:5" | "1:1";

/** Categorías del brief de imagen (sección 5) */
export type ImageCategory = "workshop" | "materials" | "technical" | "product";

/**
 * Hueco de imagen. Mientras `src` no exista se pinta un marco con el ID, la proporción y la descripción.
 * Para poner la foto real: importar el WebP de assets/motlle/ y asignarlo a `src`. El alt va en en.ts / es.ts.
 */
export type ImageSlot = {
  id: string;
  ratio: Ratio;
  category: ImageCategory;
  /** Qué foto hace falta (nota interna para Luca; se ve en el hueco mientras no hay foto) */
  brief: string;
  src?: StaticImageData;
};

export type MotlleLink = { label: string; href: string };

export type MotlleDictionary = {
  lang: Locale;
  meta: { title: string; description: string };
  ui: {
    skip: string;
    language: string;
    english: string;
    spanish: string;
    menuOpen: string;
    menuClose: string;
    mainNav: string;
    /** Texto que se ve en el hueco mientras no hay foto */
    imagePending: string;
    /** Banner de cookies en /launch */
    consent: string;
  };
  brand: { name: string; descriptor: string; location: string };
  nav: { links: MotlleLink[]; cta: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    text: string;
    cta: string;
    location: string;
    /** Pie de la foto principal: describe lo que se ve en ella (actualizar al poner la foto real) */
    caption: string;
  };
  process: {
    /** Nombre de la sección; el número (01, 02…) se calcula según el orden del menú */
    label: string;
    title: string;
    intro: string;
    stages: {
      title: string;
      text: string;
      /** Clave de images.ts; la foto va debajo del texto de esa fase */
      image?: "procTech" | "procWorkshop";
      caption?: string;
    }[];
  };
  projects: {
    label: string;
    title: string;
    intro: string;
  };
  studio: {
    label: string;
    title: string;
    lead: string;
    paragraphs: string[];
    /** Pruebas de experiencia: solo se publican las que tengan approved: true (las aprueba Luca) */
    proofs: { text: string; approved: boolean }[];
  };
  faq: {
    label: string;
    title: string;
    items: { q: string; a: string }[];
  };
  appointment: {
    label: string;
    title: string;
    question: string;
    text: string;
    cta: string;
    /** Línea previa al email ("Or write to") */
    emailLead: string;
    /** Asunto del email cuando aún no hay página de reservas */
    emailSubject: string;
  };
  footer: {
    cookies: string;
    backToTop: string;
    contact: string;
  };
  /** Textos alternativos por ID de hueco (images.ts) */
  alt: Record<string, string>;
};
