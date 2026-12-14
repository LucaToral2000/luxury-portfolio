import type { Locale } from "@/content/types";
import { en } from "./en";
import { es } from "./es";
import type { MotlleDictionary } from "./types";

const dictionaries: Record<Locale, MotlleDictionary> = { en, es };

export function getMotlle(lang: Locale): MotlleDictionary {
  return dictionaries[lang];
}
