import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { siteUrl } from "@/lib/site";

// Required by output: "export" — written once to out/sitemap.xml at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, priority: 1 },
    ...articles.map((article) => ({
      url: `${siteUrl}/${article.slug}`,
      priority: 0.8,
    })),
  ];
}
