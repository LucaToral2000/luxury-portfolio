import type { MetadataRoute } from "next";
import { dict } from "@/content/en";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${dict.site.url}/sitemap.xml`,
    host: dict.site.url,
  };
}
