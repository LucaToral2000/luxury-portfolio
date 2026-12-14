import { permanentRedirect } from "next/navigation";

/**
 * Página /visuals RETIRADA el 08-12-2026. next.config.ts ya redirige /visuals y /es/visuals a la home; este archivo
 * solo queda porque no se puede borrar desde aquí: `npm run cleanup` lo mueve a _unused/ (o borra la carpeta a mano).
 */
export default async function RetiredVisuals({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  permanentRedirect(lang === "es" ? "/es" : "/");
}
