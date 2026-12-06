import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getCommissions, getNews } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { NewsList } from "@/components/sections/NewsList";
import { Container, Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("news");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/news",
    locale,
  });
}

export default async function NewsPage() {
  const t = await getTranslations("news");
  const locale = (await getLocale()) as Locale;
  const commissions = getCommissions().map((c) => ({
    slug: c.slug,
    name: pick(c.name, locale),
  }));
  return (
    <>
      <PageHeader label={t("label")} title={t("title")} intro={t("intro")} />
      <Section>
        <Container>
          <NewsList posts={getNews()} commissions={commissions} />
        </Container>
      </Section>
    </>
  );
}
