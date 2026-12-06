import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { CommissionCards } from "@/components/sections/CommissionCards";
import { Container, Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("commissions");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/commissions",
    locale,
  });
}

export default async function CommissionsPage() {
  const t = await getTranslations("commissions");
  return (
    <>
      <PageHeader label={t("label")} title={t("title")} intro={t("intro")} />
      <Section>
        <Container>
          <h2 className="sr-only">{t("title")}</h2>
          <CommissionCards withHeader={false} />
        </Container>
      </Section>
    </>
  );
}
