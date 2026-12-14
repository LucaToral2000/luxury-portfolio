import CookieButton from "@/components/motlle/CookieButton";
import EmailLink from "@/components/EmailLink";
import { LanguageSwitch } from "@/components/motlle/Header";
import Pending from "@/components/motlle/Pending";
import { isDev, motlleConfig } from "@/content/motlle/config";
import type { MotlleDictionary } from "@/content/motlle/types";
import { encodeEmail } from "@/lib/email";

/**
 * 07 — Footer. Mínimo: marca, descriptor, ciudad, email, idioma y cookies.
 * Sin enlace a lucatoral.com ni redes (MOTLLE va por separado), sin datos legales inventados.
 * Mientras no exista el email de MOTLLE, la columna de contacto solo muestra un aviso en local.
 */
export default function Footer({ d }: { d: MotlleDictionary }) {
  const t = d.footer;
  return (
    <footer className="border-t border-[var(--m-line)]">
      <div className="m-wrap m-grid gap-y-10 py-12 md:py-16">
        <div className="col-span-4 md:col-span-4">
          <p className="text-[0.9375rem] font-semibold tracking-[0.28em]">
            {d.brand.name}
          </p>
          <p className="m-label mt-3">{d.brand.descriptor}</p>
        </div>

        <div className="col-span-4 md:col-span-3">
          <p className="m-label">{d.brand.location}</p>
        </div>

        {(motlleConfig.email || isDev) && (
          <div className="col-span-4 md:col-span-3">
            <p className="m-label mb-2">{t.contact}</p>
            {motlleConfig.email ? (
              <EmailLink
                code={encodeEmail(motlleConfig.email)}
                className="m-link text-[0.875rem]"
              />
            ) : (
              <Pending>Pending: MOTLLE email</Pending>
            )}
          </div>
        )}

        <div className="col-span-4 flex flex-wrap items-start gap-x-8 gap-y-4 md:col-span-2 md:col-start-11 md:flex-col md:items-end md:text-right">
          <LanguageSwitch d={d} />
          <CookieButton
            label={t.cookies}
            className="m-label min-h-8 transition-colors hover:text-ink"
          />
          <a
            href="#top"
            className="m-label inline-flex min-h-8 items-center transition-colors hover:text-ink"
          >
            {t.backToTop} ↑
          </a>
        </div>

        <p className="m-label col-span-4 md:col-span-12">
          © {new Date().getFullYear()} {d.brand.name}
        </p>
      </div>
    </footer>
  );
}
