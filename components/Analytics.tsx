"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

export const CONSENT_EVENT = "lt:open-consent";
const KEY = "lt-analytics-consent";
const GA_ID = "G-1F91XGYFZY";

type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Google Analytics solo tras aceptar (RGPD). Banner discreto en la parte inferior.
 */
export default function Analytics({
  text,
  accept,
  decline,
  launchText,
}: {
  text: string;
  accept: string;
  decline: string;
  /** Texto del banner en /launch (MOTLLE), que habla como estudio y no en primera persona */
  launchText?: string;
}) {
  const pathname = usePathname();
  const message = launchText && /(^|\/)launch(\/|$)/.test(pathname ?? "") ? launchText : text;
  const [consent, setConsent] = useState<Consent>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- se lee localStorage tras montar para no romper la hidratación
    setConsent(stored);
    if (stored === null) {
      const t = setTimeout(() => setOpen(true), 1500);
      return () => clearTimeout(t);
    }
  }, []);

  // Clics en enlaces y botones marcados con data-track → evento en GA (solo si hay consentimiento)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (el?.dataset.track) track(el.dataset.track);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
  }, []);

  const choose = (value: Exclude<Consent, null>) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setConsent(value);
    setOpen(false);
    if (value === "denied" && typeof window !== "undefined") {
      // Si ya estaba cargado, desactiva el envío de datos en esta sesión.
      (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = true;
    }
  };

  return (
    <>
      {consent === "granted" && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}

      <div
        role="dialog"
        aria-live="polite"
        aria-label="Cookies"
        className={`fixed inset-x-3 bottom-3 z-[80] mx-auto max-w-xl rounded-2xl border border-white/10 bg-black/80 p-4 text-sm text-neutral-300 backdrop-blur-xl transition-all duration-700 sm:inset-x-6 sm:bottom-6 sm:flex sm:items-center sm:gap-6 sm:p-5 ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
        }`}
      >
        <p className="leading-relaxed">{message}</p>
        <div className="mt-4 flex shrink-0 gap-3 sm:mt-0">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="min-h-10 rounded-full border border-white/15 px-4 text-xs tracking-wide transition-colors hover:border-white/40"
          >
            {decline}
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="min-h-10 rounded-full bg-white px-4 text-xs tracking-wide text-black transition-colors hover:bg-neutral-200"
          >
            {accept}
          </button>
        </div>
      </div>
    </>
  );
}
