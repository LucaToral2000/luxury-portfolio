import CtaLink from "@/components/motlle/CtaLink";
import MobileMenu from "@/components/motlle/MobileMenu";
import type { MotlleDictionary } from "@/content/motlle/types";
import { motlleConfig } from "@/content/motlle/config";
import { localePath, locales } from "@/lib/i18n";

/** Selector EN / ES. Lleva a la misma página en el otro idioma. */
export function LanguageSwitch({ d, className = "" }: { d: MotlleDictionary; className?: string }) {
  return (
    <ul aria-label={d.ui.language} className={`m-label flex items-center gap-1.5 ${className}`}>
      {locales.map((code, i) => {
        const active = code === d.lang;
        return (
          <li key={code} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            <a
              href={localePath(code, motlleConfig.path)}
              hrefLang={code}
              lang={code}
              aria-current={active ? "page" : undefined}
              aria-label={code === "en" ? d.ui.english : d.ui.spanish}
              className={`inline-flex min-h-8 items-center px-0.5 transition-colors ${
                active ? "text-ink" : "hover:text-ink"
              }`}
            >
              {code.toUpperCase()}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Cabecera compacta: marca, cuatro enlaces, idioma y cita. En móvil, marca + menú. */
export default function Header({ d }: { d: MotlleDictionary }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--m-line)] bg-bone">
      <div className="m-wrap flex h-14 items-center justify-between gap-6 lg:h-16">
        <a href="#top" className="text-[0.9375rem] font-semibold tracking-[0.28em] text-ink">
          {d.brand.name}
        </a>

        <nav aria-label={d.ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {d.nav.links.map((l, i) => (
              <li key={l.href}>
                <a href={l.href} className="group flex items-baseline gap-2 text-[0.8125rem] text-ink">
                  <span className="m-label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="transition-opacity group-hover:opacity-60">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <LanguageSwitch d={d} />
          <CtaLink label={d.nav.cta} size="sm" />
        </div>

        <MobileMenu
          labels={{ open: d.ui.menuOpen, close: d.ui.menuClose, nav: d.ui.mainNav }}
          links={d.nav.links}
        >
          <div className="flex flex-col gap-6">
            <CtaLink label={d.nav.cta} className="w-full" />
            <LanguageSwitch d={d} />
          </div>
        </MobileMenu>
      </div>
    </header>
  );
}
