import { bookingHref, bookingIsExternal } from "@/content/motlle/config";

type Props = {
  label: string;
  variant?: "primary" | "secondary";
  size?: "md" | "sm";
  className?: string;
};

/**
 * Botón de cita. Con bookingUrl configurado abre la página de reservas de Google Calendar en otra pestaña;
 * sin él baja a la sección #appointment. Nunca es un botón decorativo sin destino.
 */
export default function CtaLink({ label, variant = "primary", size = "md", className = "" }: Props) {
  const external = bookingIsExternal();
  return (
    <a
      href={bookingHref()}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      data-track="motlle_booking"
      className={`m-btn m-btn-${variant} ${size === "sm" ? "m-btn-sm" : ""} ${className}`}
    >
      <span>{label}</span>
      <span aria-hidden className="m-arrow">
        ↗
      </span>
    </a>
  );
}
