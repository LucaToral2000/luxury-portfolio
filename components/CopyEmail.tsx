"use client";

import { useState } from "react";

export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="min-h-11 rounded-full border border-white/15 px-4 text-[11px] uppercase tracking-[0.2em] text-neutral-300 transition-colors duration-500 hover:border-white/40 hover:text-white"
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
