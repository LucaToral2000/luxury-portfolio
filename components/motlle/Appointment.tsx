import CtaLink from "@/components/motlle/CtaLink";
import EmailLink from "@/components/EmailLink";
import Pending from "@/components/motlle/Pending";
import { bookingIsExternal, motlleConfig } from "@/content/motlle/config";
import type { MotlleDictionary } from "@/content/motlle/types";
import { encodeEmail } from "@/lib/email";

/**
 * 06 — Cita (conversión principal). Titular grande, la pregunta y un único botón.
 * Con bookingUrl configurado, el botón abre la página de reservas de Google Calendar; sin él, abre un email
 * con asunto ya puesto; si tampoco hay email, solo un aviso de pendiente en local (nunca un botón decorativo). El email va codificado en el HTML (lib/email.ts).
 */
export default function Appointment({ d }: { d: MotlleDictionary }) {
  const t = d.appointment;
  const code = motlleConfig.email ? encodeEmail(motlleConfig.email) : null;
  return (
    <section
      id="appointment"
      aria-labelledby="appointment-title"
      className="m-wrap pb-24 md:pb-32 lg:pb-40"
    >
      <div className="border-t border-ink pt-6 md:pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <p className="m-label text-ink">{t.label}</p>
          <p className="m-label hidden sm:block">{d.hero.location}</p>
        </div>

        <h2 id="appointment-title" className="m-display mt-10 md:mt-14">
          {t.title}
        </h2>

        <div className="m-grid mt-12 md:mt-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <p className="m-lead">{t.question}</p>
            <p className="m-body mt-4 text-ink/75">{t.text}</p>
            <div className="mt-8">
              {bookingIsExternal() ? (
                <CtaLink label={t.cta} className="w-full sm:w-auto" />
              ) : code ? (
                <EmailLink
                  code={code}
                  subject={t.emailSubject}
                  className="m-btn m-btn-primary w-full sm:w-auto"
                >
                  <span>{t.cta}</span>
                  <span aria-hidden className="m-arrow">
                    ↗
                  </span>
                </EmailLink>
              ) : (
                <Pending>
                  Pending: Google Calendar booking link (bookingUrl) and MOTLLE
                  email — content/motlle/config.ts
                </Pending>
              )}
            </div>
            {code && (
              <p className="mt-6 text-[0.9375rem] text-ink/75">
                {t.emailLead}{" "}
                <EmailLink
                  code={code}
                  subject={t.emailSubject}
                  className="m-link text-ink"
                />
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
