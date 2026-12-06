import "@fontsource/eb-garamond/400.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/400-italic.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "@fontsource-variable/source-serif-4/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import "@/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as rootLocale } from "next/root-params";
import { routing } from "@/i18n/routing";
import { defaultOgImage, isPreview, siteUrl } from "@/lib/site";
import { Footer } from "@/components/layout/Footer";
import { NavigationProgress } from "@/components/layout/NavigationProgress";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { SiteHeader, SiteHeaderView } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { Splash, splashScript } from "@/components/layout/Splash";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("siteName"), template: `%s | ${t("siteNameShort")}` },
    description: t("defaultDescription"),
    applicationName: t("siteNameShort"),
    openGraph: {
      siteName: t("siteName"),
      type: "website",
      images: [defaultOgImage],
    },
    twitter: { card: "summary_large_image" },
    // While the site shows sample content, keep it out of search results.
    robots: isPreview ? { index: false, follow: false } : undefined,
  };
}

export const viewport: Viewport = {
  themeColor: "#0F1F3D",
};

// Only the message groups that client components need are sent to the browser.
const clientNamespaces = [
  "common",
  "nav",
  "meta",
  "home",
  "forms",
  "construction",
  "news",
] as const;

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await rootLocale();
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages();
  const t = await getTranslations("meta");
  const clientMessages = Object.fromEntries(
    clientNamespaces.map((ns) => [ns, messages[ns]]),
  );

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashScript }} />
        <noscript>
          <style>{`[data-fade]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <Splash name={t("siteNameShort")} />
        <Suspense>
          <NavigationProgress />
        </Suspense>
        <NextIntlClientProvider messages={clientMessages}>
          <SkipLink />
          <PreviewBanner />
          <Suspense fallback={<SiteHeaderView pathname={null} />}>
            <SiteHeader />
          </Suspense>
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
