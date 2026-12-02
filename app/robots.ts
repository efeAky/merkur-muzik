import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Required by output: "export" — written once to out/robots.txt at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
