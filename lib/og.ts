// Miniatura de enlaces (LinkedIn, WhatsApp, X, email…): 1200×630, una por idioma, en public/.
// Si se cambia la imagen, darle un nombre nuevo: las redes cachean la miniatura por URL.
// Originales y script: Claude outputs/og (foto del anillo: _source/images/og-ring-blue-satin.png, recorte 625 590 1100).
export function ogImagePath(lang: string) {
  return lang === "es" ? "/og-2026-12b-es.jpg" : "/og-2026-12b-en.jpg";
}

export function ogImage(lang: string, alt: string) {
  return { url: ogImagePath(lang), width: 1200, height: 630, type: "image/jpeg", alt };
}
