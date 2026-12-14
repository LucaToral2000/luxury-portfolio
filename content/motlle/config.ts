/**
 * Configuración de MOTLLE que no depende del idioma.
 *
 * PENDIENTE (10-12-2026):
 *  - bookingUrl: enlace público de la página de citas de Google Calendar
 *    (Google Calendar → agenda de citas → Compartir → "Página de reservas", p. ej. https://calendar.app.google/XXXX).
 *    Es un enlace normal: no se incrusta nada, no hay que tocar la CSP ni se añaden cookies de terceros.
 *  - email: dirección propia de MOTLLE (aún no creada). No usar el email personal de Luca.
 *  - MOTLLE irá como web separada de lucatoral.com (dominio propio); no se enlazan entre sí.
 *
 * Mientras falten, los botones de cita bajan a #appointment y allí, solo en local, se ve un aviso de pendiente.
 * En producción no se pinta ningún botón sin destino.
 */
export const motlleConfig = {
  bookingUrl: null as string | null,
  /** Email de MOTLLE (se codifica en el HTML, ver lib/email.ts) */
  email: null as string | null,
  /** Ruta pública sin idioma (provisional mientras viva dentro de lucatoral.com) */
  path: "/launch",
};

export function bookingHref() {
  return motlleConfig.bookingUrl ?? "#appointment";
}
export function bookingIsExternal() {
  return motlleConfig.bookingUrl !== null;
}
export const isDev = process.env.NODE_ENV === "development";
