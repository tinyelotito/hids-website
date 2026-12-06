// DRAFT: the President must approve this notice before launch (see src/content/legal.ts).
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { privacySections, privacyUpdated } from "@/content/legal";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { LegalPage } from "@/components/sections/LegalPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("legal");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("privacyTitle"),
    description: t("privacyDescription"),
    path: "/legal/privacy",
    locale,
  });
}

export default async function PrivacyPage() {
  const t = await getTranslations("legal");
  return (
    <LegalPage
      title={t("privacyTitle")}
      sections={privacySections}
      updated={privacyUpdated}
    />
  );
}
