"use client";

import { CONSENT_EVENT } from "@/components/Analytics";

/** Reabre el banner de cookies (mismo mecanismo que la web principal, con el estilo de MOTLLE). */
export default function CookieButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))} className={className}>
      {label}
    </button>
  );
}
