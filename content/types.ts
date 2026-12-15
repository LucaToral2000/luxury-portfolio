import type { ServiceKey } from "./tools";
import type { StaticImageData } from "next/image";

export type NavLink = { label: string; href: string };

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  external?: boolean;
};

export type ArchiveItem = {
  id: string;
  brand: string;
  title: string;
  description: string;
  alt: string;
  image: StaticImageData;
};

/** Un paso de la secuencia "un archivo, todos los usos" */
export type FileStage = { title: string; text: string; image?: StaticImageData; imageAlt?: string; gallery?: { image: StaticImageData; imageAlt: string }[] };


export type Service = {
  /** Relaciona el servicio con sus herramientas (content/tools.ts) */
  key: ServiceKey;
  title: string;
  text: string;
  link?: NavLink;
};


/** Un recurso de la galería de una tarjeta de "Examples of my work". `position` = punto focal (object-position). */
export type WorkMedia =
  | { kind: "image"; src: StaticImageData; alt: string; fit?: "cover" | "contain"; position?: string }
  | { kind: "video"; src: string; poster: StaticImageData; alt: string; fit?: "cover" | "contain"; position?: string };
/** Textos de una tarjeta (por idioma). Los medios viven en content/work-media.ts, compartidos por los dos idiomas. */
export type WorkProject = { id: string; title: string };

export type Step = { title: string; time?: string; text: string };

export type Faq = { q: string; a: string };

export type Option = { value: string; label: string };

export type Locale = "en" | "es";

export type Dictionary = {
  lang: Locale;
  /** Selector de idioma (banderas): textos para lectores de pantalla y el enlace de saltar al contenido */
  ui: { language: string; english: string; spanish: string; skip: string };
  site: {
    name: string;
    url: string;
    title: string;
    description: string;
    shortDescription: string;
    locale: string;
    email: string;
    location: string;
    social: { linkedin: string; instagram?: string };
  };
  nav: { links: NavLink[]; cta: NavLink; menuOpen: string; menuClose: string; home: string };
  hero: {
    /** Línea pequeña sobre el titular (ciudad y especialidad), en versalitas espaciadas */
    eyebrow: string;
    /** Titular en dos líneas; la segunda va entera en cursiva */
    title: { line1: string; line2: string };
    text: string;
    /** Portada centrada (prueba 08-12-2026): nombre del estudio y una línea */
    brand: string;
    /** Titular de LinkedIn: rol + detalles (se separan con líneas finas) */
    lead: string;
    leadDetails: string[];
    /** Indicador "01 Explore" bajo la frase: baja a la siguiente sección */
    explore: { index: string; label: string; href: string };
    viewerNote: string;
    /** Pista del visor en pantallas táctiles (el gesto vertical baja la página). */
    viewerNoteTouch: string;
    viewerZoomIn: string;
    viewerZoomOut: string;
    viewerAlt: string;
  };
  /** Banner de marcas. `logo` = ruta en /public/images/brands (se pinta en blanco); `height` = alto en px en escritorio para igualar el peso visual. Sin logo se muestra el nombre. */
  brands: { label: string; items: { name: string; logo?: string; height?: number }[] };
  oneFile: { title: string; text: string; nextImage: string; stages: FileStage[] };
  services: {
    title: string;
    text: string;
    /** Título accesible y visible del lateral de herramientas */
    toolsLabel: string;
    /** Indicación breve (sobre todo para móvil): tocar un servicio o una herramienta */
    hint: string;
    /** Para lectores de pantalla: "Used in" / "Se usa en" */
    usedIn: string;
    items: Service[];
  };
  /** tapHint: aviso solo en pantallas táctiles sobre la primera tarjeta (las tarjetas son galerías que se tocan). */
  work: { title: string; text: string; projects: WorkProject[]; galleryLabel: string; next: string; tapHint: string };
  /** Sección de ofertas (antes "Launching your first collection?"): dos ofertas independientes en la misma sección */
  emerging: {
    /** Pestañas (accesibles) para elegir oferta */
    tabsLabel: string;
    collection: { tab: string; eyebrow: string; title: string; text: string; note: string; capabilities: string[]; cta: string; imageAlt: string };
    viewer: { tab: string; eyebrow: string; title: string; text: string; note: string; send: string; cta: string; prev: string; next: string };
  };
  process: { title: string; text: string; steps: Step[] };
  /** Página /about (ya no es una sección de la home) */
  about: {
    metaTitle: string;
    metaDescription: string;
    back: string;
    eyebrow: string;
    name: string;
    role: string;
    paragraphs: string[];
    facts: { value: string; label: string }[];
    portraitAlt: string;
    strengths: { title: string; items: { title: string; text: string }[] };
    experience: { title: string; items: { period: string; role: string; company: string; text: string }[] };
    workshop: { title: string; text: string; toolsLabel: string; tools: string };
    training: { title: string; items: { period: string; title: string; school: string }[] };
    languages: { title: string; text: string };
    end: { title: string; text: string; cta: NavLink; back: string };
    linkedinCta: string;
  };
  faq: { title: string; items: Faq[]; moreTitle: string; moreText: string; moreCta: string };
  contact: {
    title: string;
    text: string;
    /** Acción principal: reservar la llamada (lib/booking.ts) */
    booking: { title: string; meta: string; button: string; pending: string };
    /** Acción secundaria: enviar un brief */
    brief: { title: string; text: string };
    ndaLabel: string;
    nda: string;
    copy: string;
    copied: string;
    links: ContactLink[];
    /** Texto para Instagram mientras no haya cuenta (site.social.instagram vacío) */
    comingSoon: string;
    emailLabel: string;
    locationLabel: string;
    form: {
      name: string;
      email: string;
      brand: string;
      brandHint: string;
      type: string;
      choose: string;
      types: Option[];
      message: string;
      messageHint: string;
      files: string;
      filesHint: string;
      submit: string;
      sending: string;
      sent: string;
      sentText: string;
      fallback: string;
      errorGeneric: string;
      privacy: string;
    };
  };
  footer: { tagline: string; rights: string; backToTop: string; cookies: string; links: NavLink[] };
  consent: { text: string; accept: string; decline: string };
  archive: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    all: string;
    close: string;
    previous: string;
    next: string;
    open: string;
    endTitle: string;
    endCta: string;
    items: ArchiveItem[];
  };
};
