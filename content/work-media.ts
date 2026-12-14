import type { Locale, WorkMedia } from "@/content/types";
import badBunny1 from "@/assets/work/bad-bunny-1.webp";
import badBunny2 from "@/assets/work/bad-bunny-2.webp";
import badBunny3 from "@/assets/work/bad-bunny-3.webp";
import laroiStage from "@/assets/work/kid-laroi-stage.webp";
import laroiCrowd from "@/assets/work/kid-laroi-crowd.webp";
import laroiMicPoster from "@/assets/work/kid-laroi-mic-poster.webp";
import misuiCover from "@/assets/work/misui-fluent-cover.webp";
import misuiLife1 from "@/assets/work/misui-fluent-lifestyle-1.webp";
import misuiM1 from "@/assets/work/misui-fluent-m1.webp";
import misuiLife2 from "@/assets/work/misui-fluent-lifestyle-2.webp";
import goldCover from "@/assets/work/gold-dealers-cover.webp";
import goldPoster from "@/assets/work/gold-dealers-poster.webp";
import edCover from "@/assets/work/estrella-damm-cover.webp";
import edRing2025 from "@/assets/work/estrella-damm-ring-2025.webp";
import edBelt from "@/assets/work/estrella-damm-belt-opener.webp";
import edPoster from "@/assets/work/estrella-damm-poster.webp";
import emeCover from "@/assets/work/eme-studios-cover.webp";
import emePoster from "@/assets/work/eme-studios-poster.webp";

import gqRing1 from "@/assets/work/gq-ring-1.webp";
import gqRing2 from "@/assets/work/gq-ring-2.webp";
import gqRing3 from "@/assets/work/gq-ring-3.webp";
import gqRingPoster from "@/assets/work/gq-ring-poster.webp";
import casDeiaCollage from "@/assets/work/cas-deia-collage.webp";
import casDeiaPoster from "@/assets/work/cas-deia-poster.webp";
import veladaIbai from "@/assets/work/velada-ibai.webp";
import veladaPoster from "@/assets/work/velada-poster.webp";
import lightersCover from "@/assets/work/lighters-cover.webp";
import lightersPoster from "@/assets/work/lighters-poster.webp";
import scuffersCollage from "@/assets/work/scuffers-collage.webp";
import scuffersLife1 from "@/assets/work/scuffers-life-1.webp";
import scuffersLife2 from "@/assets/work/scuffers-life-2.webp";
import scuffersLife3 from "@/assets/work/scuffers-life-3.webp";
import gdCustomCover from "@/assets/work/gold-dealers-custom-cover.webp";
import gdCustomPoster from "@/assets/work/gold-dealers-custom-poster.webp";
/**
 * Medios de cada tarjeta de "Examples of my work", en orden (el primero es la portada).
 * Originales en _source/work/ (no se tocan). Imágenes en assets/work/ (WebP), vídeos en public/video/work/ (MP4 H.264,
 * sin audio). `position` = punto focal de cada imagen; `fit: "contain"` cuando no se puede recortar nada.
 * Proyecto sin medios = la tarjeta muestra el hueco provisional.
 */
type Alt = Record<Locale, string>;
type Entry =
  | (Omit<Extract<WorkMedia, { kind: "image" }>, "alt"> & { alt: Alt })
  | (Omit<Extract<WorkMedia, { kind: "video" }>, "alt"> & { alt: Alt });

const media: Record<string, Entry[]> = {
  // 01 — Silvercoast 2026: el anillo es el de plata con la piedra blanca ovalada (índice). Detalle → escenario → energía.
  silvercoast: [
    {
      kind: "image",
      src: badBunny1,
      position: "58% 32%",
      alt: {
        en: "Bad Bunny's hand on the microphone, wearing the Silvercoast silver ring with a white oval stone",
        es: "La mano de Bad Bunny en el micrófono con el anillo de plata Silvercoast y su piedra blanca ovalada",
      },
    },
    {
      kind: "image",
      src: badBunny2,
      position: "50% 40%",
      alt: { en: "Bad Bunny on stage in a cream suit, wearing the ring", es: "Bad Bunny en el escenario con traje crema y el anillo" },
    },
    {
      kind: "image",
      src: badBunny3,
      position: "50% 30%",
      alt: { en: "Bad Bunny on stage raising both arms, ring on his hand", es: "Bad Bunny en el escenario con los brazos en alto y el anillo" },
    },
  ],
  // 02 — Misui FLUENT (diseño de Noon Passama): pulsera del nudo → en la muñeca → modelo M1 → en el brazo
  misui: [
    {
      kind: "image",
      src: misuiCover,
      position: "50% 55%",
      alt: { en: "Misui Fluent knotted silver bracelet", es: "Pulsera Fluent de Misui en plata, con nudo" },
    },
    {
      kind: "image",
      src: misuiLife1,
      position: "50% 60%",
      alt: { en: "The knotted Fluent bracelet worn on the wrist", es: "La pulsera Fluent del nudo en la muñeca" },
    },
    {
      kind: "image",
      src: misuiM1,
      alt: { en: "Fluent M1 silver bangle with two open loops", es: "Brazalete Fluent M1 en plata, con dos lazos abiertos" },
    },
    {
      kind: "image",
      src: misuiLife2,
      position: "50% 55%",
      alt: { en: "The Fluent M1 bangle worn on the upper arm", es: "El brazalete Fluent M1 en el brazo" },
    },
  ],
  // 03 — Gold Dealers: portada (colgante hexagonal) → montaje de tres colgantes sobre fondo oscuro (14 s)
  "gold-dealers": [
    {
      kind: "image",
      src: goldCover,
      position: "50% 50%",
      alt: {
        en: "Close-up of the custom hexagonal pendant: baguette stones and gold letters",
        es: "Detalle del colgante hexagonal personalizado: piedras baguette y letras en oro",
      },
    },
    {
      kind: "video",
      src: "/video/work/gold-dealers.mp4",
      poster: goldPoster,
      alt: {
        en: "Three custom pendants on a dark background: an iced hand on a Cuban chain, a cross and the hexagonal pendant",
        es: "Tres colgantes personalizados sobre fondo oscuro: una mano helada con cadena cubana, una cruz y el colgante hexagonal",
      },
    },
  ],
  // 04 — TwoJeys × Estrella Damm: abriendo la botella con el anillo (2024) → anillo 2025 → cinturón abridor 2026
  "estrella-damm": [
    {
      kind: "image",
      src: edCover,
      alt: { en: "Opening a bottle of Estrella Damm with the 2024 opener ring", es: "Abriendo una Estrella Damm con el anillo abridor de 2024" },
    },
    {
      // vídeo de la campaña del anillo 2025 (segundos 6–22,5 del original, que está en _source/work/more)
      kind: "video",
      src: "/video/work/estrella-damm.mp4",
      poster: edPoster,
      alt: {
        en: "Campaign film: opening Estrella Damm bottles with the red-enamel opener ring in the street",
        es: "Película de campaña: abriendo botellas de Estrella Damm con el anillo abridor de esmalte rojo en la calle",
      },
    },
    {
      kind: "image",
      src: edRing2025,
      alt: { en: "2025 opener ring with red enamel and stars, two views", es: "Anillo abridor de 2025 con esmalte rojo y estrellas, dos vistas" },
    },
    {
      kind: "image",
      src: edBelt,
      alt: { en: "2026 red leather belt with a bottle-opener tip", es: "Cinturón de piel roja de 2026 con la punta abridora" },
    },
  ],

  // 05 — The Kid LAROI: foto de escenario → vídeo de la funda (4:5 con los lados extendidos, sin recortar el micro) → público
  "kid-laroi": [
    {
      kind: "image",
      src: laroiStage,
      position: "45% 62%",
      alt: { en: "The Kid LAROI singing under a blue spotlight with the custom mic case", es: "The Kid LAROI cantando bajo un foco azul con la funda de micrófono" },
    },
    {
      kind: "video",
      src: "/video/work/kid-laroi-mic.mp4",
      poster: laroiMicPoster,
      alt: { en: "The silver microphone case turning in a hand", es: "La funda de micrófono de plata girando en la mano" },
    },
    {
      kind: "image",
      src: laroiCrowd,
      position: "40% 30%",
      alt: { en: "The Kid LAROI singing to the crowd with the mic case", es: "The Kid LAROI cantando frente al público con la funda" },
    },
  ],
  // 06 — Eme Studios: portada (anillos en estudio) → montaje de anillos, collares y el sello de la marca (8 s)
  "eme-studios": [
    {
      kind: "image",
      src: emeCover,
      alt: { en: "The Eme Studios seal in close-up", es: "El sello de Eme Studios en primer plano" },
    },
    {
      kind: "video",
      src: "/video/work/eme-studios.mp4",
      poster: emePoster,
      alt: {
        en: "Eme Studios campaign: signet rings, stacked rings, layered necklaces and the brand seal",
        es: "Campaña de Eme Studios: sellos, anillos combinados, collares en capas y el sello de la marca",
      },
    },
  ],
  // ── "More work" (desplegable) ──
  // GQ Hombres del Año: capturas del carrusel de Instagram de GQ sin flechas ni puntos (originales en _source/work/more)
  gq: [
    {
      kind: "image",
      src: gqRing1,
      position: "50% 45%",
      alt: { en: "The GQ Men of the Year ring by TwoJeys, in black and white", es: "El anillo GQ Hombres del Año de TwoJeys, en blanco y negro" },
    },
    {
      // "Así se forjó el exclusivo anillo…" (GQ Spain): recorte 4:5 del vertical
      kind: "video",
      src: "/video/work/gq-ring.mp4",
      poster: gqRingPoster,
      alt: { en: "The GQ ring coming out of the casting and being finished by hand", es: "El anillo de GQ saliendo de fundición y acabándose a mano" },
    },
    {
      kind: "image",
      src: gqRing2,
      position: "50% 40%",
      alt: { en: "Daddy Yankee presenting the ring to Bad Gyal at the GQ dinner", es: "Daddy Yankee entregando el anillo a Bad Gyal en la cena de GQ" },
    },
    {
      kind: "image",
      src: gqRing3,
      position: "50% 35%",
      alt: { en: "Two guests at the GQ gala wearing the ring", es: "Dos invitados de la gala de GQ con el anillo puesto" },
    },
  ],
  // Cas Deià: collage de piezas de plata de la colección Legado (packshots de casdeia.com) + vídeo de campaña de su web
  "cas-deia": [
    {
      kind: "image",
      src: casDeiaCollage,
      alt: {
        en: "Twelve Cas Deià silver pieces: cross and star rings, star and cross bracelets, cross pendants and earrings",
        es: "Doce piezas de plata de Cas Deià: anillos de cruz y estrella, pulseras de estrellas y cruces, colgantes de cruz y pendientes",
      },
    },
    {
      kind: "video",
      src: "/video/work/cas-deia.mp4",
      poster: casDeiaPoster,
      alt: { en: "Cas Deià campaign film: necklaces, bracelets and rings by the sea", es: "Película de campaña de Cas Deià: collares, pulseras y anillos junto al mar" },
    },
  ],
  // La Velada del Año VI: fotograma del clip de Ibai + el clip (segundos 4–16,5; los subtítulos van incrustados en el original)
  velada: [
    {
      kind: "image",
      src: veladaIbai,
      position: "55% 50%",
      alt: { en: "Ibai holding up the La Velada del Año VI ring", es: "Ibai enseñando el anillo de La Velada del Año VI" },
    },
    {
      kind: "video",
      src: "/video/work/velada.mp4",
      poster: veladaPoster,
      alt: { en: "Ibai presenting the winners' ring of La Velada del Año VI", es: "Ibai presentando el anillo de los ganadores de La Velada del Año VI" },
    },
  ],
  // Fundas de mechero de TwoJeys: foto de las tres (fondo rojo ampliado a 4:5) + vídeo de la funda vaquera
  lighters: [
    {
      kind: "image",
      src: lightersCover,
      alt: {
        en: "Three TwoJeys lighter cases on red: a saxophone, a cowboy-hat case and a mushroom",
        es: "Tres fundas de mechero de TwoJeys sobre rojo: un saxofón, una funda con sombrero vaquero y una seta",
      },
    },
    {
      kind: "video",
      src: "/video/work/lighters.mp4",
      poster: lightersPoster,
      alt: { en: "The cowboy-hat lighter case opening in a hand", es: "La funda de mechero con sombrero vaquero abriéndose en la mano" },
    },
  ],
  // Gold Dealers Custom: montaje de 15 stories destacadas "CUSTOM" (1,2 s cada una, cortes secos, 4:5). Fuente: Escritorio\PortdolioPiezas
  "gold-dealers-custom": [
    {
      kind: "image",
      src: gdCustomCover,
      alt: { en: "Custom iced initials pendant reading AC, held in a black glove", es: "Colgante personalizado con las iniciales AC, sujeto con un guante negro" },
    },
    {
      kind: "video",
      src: "/video/work/gold-dealers-custom.mp4",
      poster: gdCustomPoster,
      alt: {
        en: "Fifteen Gold Dealers custom pieces in quick cuts: name pendants, initials, crosses, signet rings and a cuff",
        es: "Quince piezas personalizadas de Gold Dealers en cortes rápidos: colgantes con nombre, iniciales, cruces, sellos y un brazalete",
      },
    },
  ],
  // Scuffers: collage de anillos de plata a la venta + Elen AG Bracelet y Social AG Necklace (packshots de scuffers.com),
  // y tres fotos de campaña de sus fichas de producto (no hay vídeo de campaña de joyas en su web)
  scuffers: [
    {
      kind: "image",
      src: scuffersCollage,
      alt: {
        en: "Ten Scuffers silver signet rings with the Elen bracelet and the Social necklace",
        es: "Diez sellos de plata de Scuffers con la pulsera Elen y el collar Social",
      },
    },
    {
      kind: "image",
      src: scuffersLife1,
      position: "50% 40%",
      alt: { en: "Model in a black tee wearing the Elen bracelet and a Scuffers ring", es: "Modelo con camiseta negra, la pulsera Elen y un anillo de Scuffers" },
    },
    {
      kind: "image",
      src: scuffersLife2,
      alt: { en: "Scuffers silver signet rings on both hands", es: "Sellos de plata de Scuffers en las dos manos" },
    },
    {
      kind: "image",
      src: scuffersLife3,
      alt: { en: "Fist towards the camera wearing Scuffers rings", es: "Puño hacia la cámara con anillos de Scuffers" },
    },
  ],
};

export function getWorkMedia(id: string, lang: Locale): WorkMedia[] {
  return (media[id] ?? []).map((m) => ({ ...m, alt: m.alt[lang] }) as WorkMedia);
}
