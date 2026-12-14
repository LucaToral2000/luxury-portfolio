import ContactForm from "@/components/ContactForm";
import CopyEmail from "@/components/CopyEmail";
import EmailLink from "@/components/EmailLink";
import Reveal from "@/components/Reveal";
import SplitText from "@/components/SplitText";
import { getDict } from "@/lib/i18n";
import { getBookingUrl } from "@/lib/booking";
import { encodeEmail } from "@/lib/email";

/** Logos de redes (trazos simples, heredan el color del texto) */
function SocialIcon({ name }: { name: string }) {
  if (name === "linkedin")
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="h-[1em] w-[1em] shrink-0" fill="currentColor">
        <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="h-[1em] w-[1em] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.4" />
        <circle cx="17.6" cy="6.4" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  return null;
}

export default function Contact() {
  const { contact, site } = getDict();
  const emailCode = encodeEmail(site.email);
  const bookingUrl = getBookingUrl();
  const links = site.social.instagram
    ? [...contact.links, { label: "Instagram", value: "Instagram", href: site.social.instagram, external: true }]
    : contact.links;

  return (
    <section id="contact" className="relative z-10 border-t border-white/10 px-5 py-20 sm:px-8 md:px-20 md:py-28">
      <div className="mx-auto max-w-[1500px]">
        {/* 1 · Introducción + reserva de llamada (acción principal) */}
        <div className="grid items-end gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
          <Reveal>
            <SplitText as="h2" className="mb-5 text-[clamp(2.4rem,6vw,4.25rem)] font-extralight leading-[1]" text={contact.title} />
            <p className="max-w-[48ch] text-lg leading-relaxed text-neutral-400">{contact.text}</p>
          </Reveal>

          <Reveal delay={120}>
            <div id="book" className="scroll-mt-28 rounded-3xl border border-white/20 bg-white/[0.035] p-7 sm:p-9">
              <h3 className="text-2xl font-light leading-snug md:text-[1.75rem]">{contact.booking.title}</h3>
              <p className="mt-2 text-sm tracking-wide text-neutral-400">{contact.booking.meta}</p>
              {bookingUrl ? (
                <a
                  href={bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="click_book_call"
                  className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-ivory px-8 text-base text-black transition duration-500 hover:bg-white sm:w-auto"
                >
                  {contact.booking.button}
                  <span aria-hidden>↗</span>
                </a>
              ) : (
                <>
                  {/* Sin enlace de reservas configurado (lib/booking.ts): botón visiblemente inactivo, sin destino */}
                  <span
                    role="link"
                    aria-disabled="true"
                    className="mt-8 inline-flex min-h-14 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/15 px-8 text-base text-neutral-500 sm:w-auto"
                  >
                    {contact.booking.button}
                    <span aria-hidden>↗</span>
                  </span>
                  <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-neutral-400">{contact.booking.pending}</p>
                </>
              )}
            </div>
          </Reveal>
        </div>

        {/* 2 · Brief del proyecto (acción secundaria) + 3 · contacto directo */}
        <div className="mt-16 grid items-start gap-14 border-t border-white/10 pt-14 md:mt-24 md:grid-cols-[1.2fr_0.8fr] md:gap-20 md:pt-20">
          <Reveal>
            <h3 className="text-2xl font-light md:text-3xl">{contact.brief.title}</h3>
            <p className="mb-8 mt-3 max-w-[52ch] leading-relaxed text-neutral-400">{contact.brief.text}</p>
            <ContactForm form={contact.form} emailCode={emailCode} />
          </Reveal>

          <Reveal delay={120} as="ul" className="space-y-8 md:pt-2">
            <li className="border-t border-white/10 pt-6">
              <p className="mb-3 text-sm text-neutral-400">{contact.emailLabel}</p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <EmailLink
                  code={emailCode}
                  className="min-h-[1.2em] break-all text-xl font-extralight transition duration-500 hover:text-neutral-400 md:text-2xl"
                />
                <CopyEmail code={emailCode} label={contact.copy} done={contact.copied} />
              </div>
            </li>
            {links.map((link) => (
              <li key={link.label} className="border-t border-white/10 pt-6">
                <p className="mb-3 text-sm text-neutral-400">{link.label}</p>
                <a
                  href={link.href}
                  data-track={`click_${link.label.toLowerCase()}`}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-3 break-all text-xl font-extralight transition duration-500 hover:text-neutral-400 md:text-2xl"
                >
                  <SocialIcon name={link.label.toLowerCase()} />
                  {link.value}
                </a>
              </li>
            ))}
            {!site.social.instagram && (
              <li className="border-t border-white/10 pt-6">
                <p className="mb-3 text-sm text-neutral-400">Instagram</p>
                <p className="inline-flex items-center gap-3 text-xl font-extralight text-neutral-400 md:text-2xl">
                  <SocialIcon name="instagram" />
                  {contact.comingSoon}
                </p>
              </li>
            )}
            <li className="border-t border-white/10 pt-6">
              <p className="mb-3 text-sm text-neutral-400">{contact.locationLabel}</p>
              <p className="text-xl font-extralight md:text-2xl">{site.location}</p>
            </li>
            <li className="border-t border-white/10 pt-6">
              <p className="mb-3 text-sm text-neutral-400">{contact.ndaLabel}</p>
              <p className="text-xl font-extralight md:text-2xl">{contact.nda}</p>
            </li>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
