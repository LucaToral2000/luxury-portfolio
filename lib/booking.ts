/**
 * Reserva de la llamada de presentación (20 min, online).
 *
 * BOOKING_URL: enlace público de la página de reservas. Recomendado: Cal.com
 *   (cal.com → Event types → nuevo evento de 20 min, ubicación "Google Meet" o "Cal Video") →
 *   copiar el enlace público, p. ej. "https://cal.com/lucatoral/intro-call".
 *   En el evento, Settings → Advanced → Booking questions: Name, Email (ya vienen), y añadir
 *   "Company / Brand" (obligatorio), "Website" (opcional) y "What would you like to discuss?" (obligatorio).
 *   También vale una página de citas de Google Calendar (https://calendar.app.google/…).
 *
 * Se abre en otra pestaña (no se incrusta nada: no hay que tocar la CSP ni se añaden cookies de terceros).
 * Mientras sea null, el botón aparece desactivado con una nota y no lleva a ninguna parte.
 * Se puede definir aquí o con la variable de entorno BOOKING_URL en Vercel (tiene prioridad).
 */
const BOOKING_URL: string | null = null;

export function getBookingUrl(): string | null {
  const url = process.env.BOOKING_URL?.trim() || BOOKING_URL;
  return url && /^https:\/\/\S+$/.test(url) ? url : null;
}
