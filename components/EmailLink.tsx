"use client";

import { useEffect, useState, type ReactNode } from "react";

export function decodeEmail(code: string) {
  return [...atob(code)].reverse().join("");
}

type Props = {
  /** Email codificado con lib/email.ts (nunca el email en claro) */
  code: string;
  subject?: string;
  className?: string;
  /** Texto del enlace; si se omite, se muestra la dirección */
  children?: ReactNode;
};

/** Enlace mailto que solo se construye en el navegador: el email no está en el HTML. */
export default function EmailLink({ code, subject, className, children }: Props) {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- se decodifica tras montar a propósito (anti-scraping)
    setEmail(decodeEmail(code));
  }, [code]);

  const href = email ? `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}` : undefined;

  return (
    <a href={href} className={className}>
      {children ?? email ?? " "}
    </a>
  );
}
