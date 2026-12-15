import type { MetadataRoute } from "next";
import { en as dict } from "@/content/en";

/**
 * Buscadores normales (Google, Bing…) sí: la web tiene que aparecer.
 * Rastreadores y agentes de IA (entrenamiento, búsqueda con IA y lectura a petición de un usuario) no.
 * robots.txt es una petición, no un muro: el bloqueo real está en proxy.ts (403 por user-agent)
 * y en el cortafuegos de Vercel (Firewall → Bot Management → AI Bots: Deny).
 */
export const AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "Claude-Web",
  "anthropic-ai",
  "Google-Extended",
  "GoogleOther",
  "Google-CloudVertexBot",
  "Applebot-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
  "meta-externalfetcher",
  "FacebookBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "MistralAI-User",
  "DuckAssistBot",
  "YouBot",
  "Diffbot",
  "AI2Bot",
  "Ai2Bot-Dolma",
  "Timpibot",
  "ImagesiftBot",
  "omgili",
  "omgilibot",
  "PanguBot",
  "Kangaroo Bot",
  "img2dataset",
  "FirecrawlAgent",
  "Scrapy",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_BOTS, disallow: "/" },
      { userAgent: "*", allow: "/", disallow: ["/3d/"] },
    ],
    sitemap: `${dict.site.url}/sitemap.xml`,
    // Sin "host": es una directiva antigua de Yandex que Google ignora (auditoría 15-12-2026); el canonical ya fija www.
  };
}
