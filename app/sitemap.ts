import type { MetadataRoute } from "next";
import { dict } from "@/content/en";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = dict.site.url;
  return [
    { url: base, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/archive`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
