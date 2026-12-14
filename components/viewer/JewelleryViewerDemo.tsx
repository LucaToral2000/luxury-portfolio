/**
 * Hueco del visor 3D de la oferta 02 ("Interactive 3D"). Provisional en gris (10-12-2026): Luca va a cambiar la escena
 * (para que se distinga de la de la portada; quizá un sello o una pieza más sencilla) y el layout de la pestaña.
 * El visor de 3 piezas ya está hecho y probado: components/viewer/PiecesViewer.tsx + pieces-viewer.js
 * (assets en public/3d/h, p2 y p3). Para volver a montarlo, renderizar aquí dentro <PiecesViewer {...labels} /> con
 * los textos de hero.viewerNote/viewerZoomIn/viewerZoomOut y emerging.viewer.prev/next.
 * La tarjeta mide lo mismo que la del visor de la portada (components/sections/Hero.tsx).
 */
export default function JewelleryViewerDemo() {
  return (
    <div
      aria-hidden
      className="relative mx-auto aspect-[16/15] w-full max-w-[1500px] overflow-hidden rounded-[1.75rem] bg-neutral-800 md:aspect-[16/9] md:w-[min(100%,max(34rem,calc((100svh-22rem)*16/9)))]"
    />
  );
}
