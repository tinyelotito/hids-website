// DRAFT: the President must approve this notice before launch (see src/content/legal.ts).
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { cookieSections, privacyUpdated } from "@/content/legal";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { LegalPage } from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("cookiesTitle"),
    description: t("cookiesDescription"),
    path: "/legal/cookies",
    locale,
  });
}

export default async function CookiesPage() {
  const t = await getTranslations("legal");
  return (
    <LegalPage
      title={t("cookiesTitle")}
      sections={cookieSections}
      updated={privacyUpdated}
    />
  );
}
