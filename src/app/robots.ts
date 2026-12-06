import type { MetadataRoute } from "next";
import { isPreview, siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // While the site is a preview with sample content, ask search engines to stay away.
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/en/styleguide", "/tr/styleguide", "/studio", "/api"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
