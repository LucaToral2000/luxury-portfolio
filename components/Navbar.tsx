"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import logo from "@/assets/images/logo.webp";
import type { Dictionary } from "@/content/types";

export default function Navbar({ nav, email }: { nav: Dictionary["nav"]; email: string }) {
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

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${
        scrolled && !open ? "border-b border-white/5 bg-black/60 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1800px] items-center justify-between px-5 py-3 sm:px-8 md:py-4" aria-label="Main">
        <Link href="/" onClick={close} className="relative z-10 transition-opacity duration-500 hover:opacity-70" aria-label={nav.home}>
          <Image src={logo} alt="" className="h-11 w-auto md:h-14" sizes="80px" preload />
        </Link>

        {/* Escritorio */}
        <div className="hidden items-center gap-10 text-sm text-neutral-400 md:flex">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="transition-all duration-500 hover:tracking-[0.2em] hover:text-white">
              {link.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="rounded-full border border-white/20 px-5 py-2 text-white transition-colors duration-500 hover:border-white/60"
          >
            {nav.cta.label}
          </a>
        </div>

        {/* Móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? nav.menuClose : nav.menuOpen}
          className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center md:hidden"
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
      </nav>
    </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 h-[100dvh] bg-black/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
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
                <a href={link.href} onClick={close} className="block py-2 text-4xl font-extralight tracking-tight text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${email}`} className="text-sm tracking-wide text-neutral-400">
            {email}
          </a>
        </div>
      </div>
    </>
  );
}
