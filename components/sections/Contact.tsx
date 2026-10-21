import CopyEmail from "@/components/CopyEmail";
import MagneticButton from "@/components/MagneticButton";
import Reveal from "@/components/Reveal";
import { dict } from "@/content/en";

export default function Contact() {
  const { contact, site } = dict;
  const links = site.social.instagram
    ? [...contact.links, { label: "Instagram", value: "Instagram", href: site.social.instagram, external: true }]
    : contact.links;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(contact.ctaSubject)}`;

  return (
    <section id="contact" className="relative z-10 border-t border-white/10 px-5 py-24 sm:px-8 md:px-20 md:py-32">
      <div className="mx-auto grid max-w-[1400px] items-start gap-16 md:grid-cols-2 md:gap-24">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.4em] text-neutral-400">{contact.eyebrow}</p>
          <h2 className="max-w-3xl text-[clamp(2.5rem,9vw,4.5rem)] font-extralight leading-[1]">{contact.title}</h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-neutral-400">{contact.text}</p>
          <MagneticButton className="mt-10 inline-block">
            <a
              href={mailto}
              className="inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-8 text-sm tracking-wide text-black transition duration-500 hover:bg-neutral-200"
            >
              {contact.cta}
              <span aria-hidden>→</span>
            </a>
          </MagneticButton>
        </Reveal>

        <Reveal delay={150} as="ul" className="space-y-10 md:space-y-12">
          {links.map((link) => (
            <li key={link.label} className="border-t border-white/10 pt-6">
              <p className="mb-3 text-sm text-neutral-400">{link.label}</p>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group inline-flex items-center gap-3 break-all text-2xl font-extralight transition duration-500 hover:text-neutral-400 md:text-4xl"
                >
                  {link.value}
                  {link.external && (
                    <span aria-hidden className="text-lg text-neutral-400 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                      ↗
                    </span>
                  )}
                </a>
                {link.href.startsWith("mailto:") && <CopyEmail email={site.email} label={contact.copy} done={contact.copied} />}
              </div>
            </li>
          ))}
          <li className="border-t border-white/10 pt-6">
            <p className="mb-3 text-sm text-neutral-400">{contact.locationLabel}</p>
            <p className="text-2xl font-extralight md:text-4xl">{site.location}</p>
          </li>
        </Reveal>
      </div>
    </section>
  );
}
