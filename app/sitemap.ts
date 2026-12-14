import type { MetadataRoute } from "next";
import { en } from "@/content/en";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = en.site.url;
  const page = (path: string, priority: number) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority,
    alternates: {
      languages: { en: `${base}${path}`, es: `${base}/es${path === "/" ? "" : path}` },
    },
  });
  return [page("/", 1), page("/about", 0.7)].flatMap((p) => [
    p,
    { ...p, url: p.alternates.languages.es, priority: p.priority - 0.1 },
  ]);
}
