import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";

/** Public address of the site, used for canonical links, sitemap and social previews. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

/**
 * Preview mode (the default for now): pages ask search engines not to index
 * them, because all content is sample content. Set NEXT_PUBLIC_PREVIEW_MODE=false
 * at launch.
 */
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW_MODE !== "false";

/** Default social preview image (the crest on navy). Posts can supply their own later. */
export const defaultOgImage = {
  url: "/og-default.png",
  width: 1200,
  height: 630,
};

/** Canonical URL and hreflang alternates for a path such as "/events". */
export function alternatesFor(
  path: string,
  locale: Locale,
): Metadata["alternates"] {
  const clean = path === "/" ? "" : path;
  return {
    canonical: `/${locale}${clean}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${clean}`])),
      "x-default": `/${routing.defaultLocale}${clean}`,
    },
  };
}

/** Standard metadata for a page. */
export function pageMetadata({
  title,
  description,
  path,
  locale,
}: {
  title?: string;
  description?: string;
  path: string;
  locale: Locale;
}): Metadata {
  return {
    title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      title,
      description,
      url: `/${locale}${path === "/" ? "" : path}`,
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      type: "website",
      images: [defaultOgImage],
    },
  };
}
