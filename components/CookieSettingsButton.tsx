"use client";

import { CONSENT_EVENT } from "@/components/Analytics";

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(CONSENT_EVENT))} className="inline-flex min-h-6 items-center transition-colors hover:text-white">
      {label}
    </button>
  );
}
