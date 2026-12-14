import { cache } from "react";
import { en } from "@/content/en";
import { es } from "@/content/es";
import type { Dictionary, Locale } from "@/content/types";

export const locales: Locale[] = ["en", "es"];
export const defaultLocale: Locale = "en";
const dictionaries: Record<Locale, Dictionary> = { en, es };

export const isLocale = (v: string): v is Locale => (locales as string[]).includes(v);

/**
 * Idioma de la petición actual. La página y el layout de app/[lang] lo fijan con setLocale() y las secciones
 * (server components) lo leen con getDict(), sin tener que pasar el diccionario por props a cada una.
 * React.cache() hace que el valor sea por petición, nunca compartido entre visitas.
 */
const current = cache(() => ({ lang: defaultLocale as Locale }));
export function setLocale(lang: Locale) {
  current().lang = lang;
}
export function getLocale(): Locale {
  return current().lang;
}
export function getDict(lang?: Locale): Dictionary {
  return dictionaries[lang ?? current().lang];
}

/** Ruta pública de una página en un idioma: inglés sin prefijo (/visuals), español con /es (/es/visuals). */
export function localePath(lang: Locale, path: string) {
  if (lang === defaultLocale) return path;
  return path === "/" ? "/es" : `/es${path}`;
}
