import CursorGlow from "@/components/CursorGlow";
import ScrollFx from "@/components/ScrollFx";
import SmoothScroll from "@/components/SmoothScroll";

/**
 * Efectos de la web principal (home, /about, /visuals): scroll suave, cursor, parallax y grano.
 * Antes estaban en app/[lang]/layout.tsx; se sacaron de ahí para que /launch (MOTLLE) no los herede.
 * Cualquier página nueva de la web principal debe incluir <MainEffects />.
 */
export default function MainEffects() {
  return (
    <>
      <SmoothScroll />
      <ScrollFx />
      <CursorGlow />
      <div aria-hidden className="grain" />
    </>
  );
}
