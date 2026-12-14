"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "@/assets/images/logo-mark.webp";
import type { Dictionary, Locale } from "@/content/types";
import EmailLink from "@/components/EmailLink";
import Flag from "@/components/Flag";

/**
 * FLOATING = prueba del 08-12-2026 (referencia AxiomAI): barra en una cápsula flotante con borde fino, logo a la
 * izquierda, enlaces centrados y CTA + banderas a la derecha. false = barra anterior a todo el ancho.
 */
const FLOATING = true;

type Languages = {
  label: string;
  current: Locale;
  items: { code: Locale; href: string; label: string }[];
};

function LanguageSwitch({
  languages,
  className = "",
}: {
  languages: Languages;
  className?: string;
}) {
  return (
    <ul
      aria-label={languages.label}
      className={`flex items-center gap-2 ${className}`}
    >
      {languages.items.map((l) => {
        const active = l.code === languages.current;
        return (
          <li key={l.code}>
            <a
              href={l.href}
              hrefLang={l.code}
              lang={l.code}
              aria-label={l.label}
              aria-current={active ? "true" : undefined}
              title={l.label}
              className={`grid h-9 w-9 place-items-center rounded-full transition duration-500 ${
                active ? "opacity-100" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Flag code={l.code} className="h-[22px] w-[22px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Navbar({
  nav,
  emailCode,
  homeHref,
  languages,
}: {
  nav: Dictionary["nav"];
  emailCode: string;
  homeHref: string;
  languages: Languages;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  const logoLink = (size: string) => (
    <Link
      href={homeHref}
      onClick={(e) => {
        close();
        // En la home, el logo sube arriba del todo en vez de recargar
        if (window.location.pathname === homeHref) {
          e.preventDefault();
          const lenis = (
            window as Window & {
              __lenis?: { scrollTo: (t: number, o?: object) => void };
            }
          ).__lenis;
          if (lenis) lenis.scrollTo(0, { duration: 1.6 });
          else
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
                ? "auto"
                : "smooth",
            });
          if (window.location.hash) history.replaceState(null, "", homeHref);
        }
      }}
      className="relative z-10 transition-opacity duration-500 hover:opacity-70"
      aria-label={nav.home}
    >
      <Image
        src={logo}
        alt=""
        className={`${size} w-auto`}
        sizes="64px"
        preload
      />
    </Link>
  );

  const burger = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? nav.menuClose : nav.menuOpen}
      className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
    >
      <span className="relative block h-3 w-7">
        <span
          className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
        />
        <span
          className={`absolute left-0 h-px w-full bg-white transition-all duration-500 ${open ? "top-1/2 -rotate-45" : "top-full"}`}
        />
      </span>
    </button>
  );

  return (
    <>
      {FLOATING ? (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 md:px-8 md:pt-4 lg:px-12">
          <nav
            aria-label="Main"
            className={`mx-auto grid max-w-[1500px] grid-cols-[auto_1fr_auto] items-center gap-6 rounded-[1.4rem] border px-4 py-2.5 transition-colors duration-700 md:px-6 lg:grid-cols-[1fr_auto_1fr] ${
              open
                ? "border-transparent bg-transparent"
                : scrolled
                  ? "border-white/12 bg-black/70 backdrop-blur-md"
                  : "border-white/10 bg-white/[0.03] backdrop-blur-md"
            }`}
          >
            {logoLink("h-8 md:h-10")}
            <div className="hidden items-center justify-center gap-10 text-[15px] text-neutral-300 lg:flex xl:gap-12 xl:text-base">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors duration-500 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="hidden items-center justify-end gap-3 lg:flex">
              <a
                href={nav.cta.href}
                className="rounded-full bg-[#fcf8f5] px-6 py-2.5 text-sm tracking-wide text-black transition-colors duration-500 hover:bg-white"
              >
                {nav.cta.label}
              </a>
              <LanguageSwitch languages={languages} className="-mr-1" />
            </div>
            <div className="col-start-3 flex justify-end lg:hidden">
              {burger}
            </div>
          </nav>
        </header>
      ) : (
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
            scrolled && !open
              ? "border-b border-white/5 bg-black/60 backdrop-blur-md"
              : "border-b border-transparent"
          }`}
        >
          <nav
            className="mx-auto flex max-w-[1620px] items-center justify-between px-5 py-4 sm:px-8 md:px-12 md:py-6 lg:px-20"
            aria-label="Main"
          >
            {logoLink("h-9 md:h-12")}

            {/* Escritorio */}
            <div className="hidden items-center gap-11 text-base text-neutral-200 lg:flex xl:text-lg">
              {nav.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-all duration-500 hover:tracking-[0.2em] hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={nav.cta.href}
                className="rounded-full border border-white/25 px-7 py-3 text-white transition-colors duration-500 hover:border-white/60"
              >
                {nav.cta.label}
              </a>
              <LanguageSwitch languages={languages} className="-mr-2" />
            </div>

            {/* Móvil */}
            {burger}
          </nav>
        </header>
      )}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 h-[100dvh] bg-black/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-between px-6 pb-10 pt-28">
          <ul className="space-y-2">
            {[...nav.links, nav.cta].map((link, i) => (
              <li
                key={link.href}
                className={`transition-all duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              >
                <a
                  href={link.href}
                  onClick={close}
                  className="block py-2 text-4xl font-extralight tracking-tight text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4">
            <EmailLink
              code={emailCode}
              className="text-sm tracking-wide text-neutral-400"
            />
            <LanguageSwitch languages={languages} />
          </div>
        </div>
      </div>
    </>
  );
}
