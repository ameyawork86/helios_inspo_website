import type { MetadataRoute } from "next";
import { SITE } from "@/lib/utils";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/thank-you/", "/gone/"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
