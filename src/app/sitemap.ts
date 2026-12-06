import type { MetadataRoute } from "next";
import {
  getAllEvents,
  getCommissions,
  getNews,
  getPartners,
} from "@/lib/content";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

const staticPaths = [
  "",
  "/about",
  "/commissions",
  "/team",
  "/events",
  "/news",
  "/partners",
  "/join",
  "/resources",
  "/contact",
  "/legal/privacy",
  "/legal/cookies",
];

/** Every page in both languages, with hreflang alternates. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...staticPaths,
    ...getCommissions().map((c) => `/commissions/${c.slug}`),
    ...getAllEvents().map((e) => `/events/${e.slug}`),
    ...getNews().map((n) => `/news/${n.slug}`),
    ...getPartners().map((p) => `/partners/${p.slug}`),
  ];
  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${siteUrl}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`]),
        ),
      },
    })),
  );
}
