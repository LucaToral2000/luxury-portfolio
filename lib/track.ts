/**
 * Evento de Google Analytics. Solo llega a GA si el visitante aceptó las cookies
 * (si no, gtag no existe y no se hace nada).
 */
export function track(event: string, params?: Record<string, string>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
  gtag?.("event", event, params);
}
