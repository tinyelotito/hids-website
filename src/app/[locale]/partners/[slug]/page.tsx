import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getPartner, getPartners } from "@/lib/content";
import { pickParagraphs, plain } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { PartnerLogo } from "@/components/sections/PartnerLogo";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleProse, SampleText } from "@/components/ui/SampleText";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export function generateStaticParams() {
  return getPartners().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/partners/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPartner(slug);
  if (!p) return {};
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: plain(p.name),
    description: plain(pickParagraphs(p.description, locale)[0] ?? ""),
    path: `/partners/${slug}`,
    locale,
  });
}

export default async function PartnerPage({
  params,
}: PageProps<"/[locale]/partners/[slug]">) {
  const { slug } = await params;
  const p = getPartner(slug);
  if (!p) notFound();
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;

  return (
    <>
      <PageHeader
        label={t(`partners.types.${p.type}`)}
        title={<SampleText text={p.name} />}
      >
        <ButtonLink href="/partners" variant="text" className="mt-6">
          <ArrowLeft aria-hidden className="size-4" /> {t("partners.back")}
        </ButtonLink>
      </PageHeader>
      <Section>
        <Container className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <PartnerLogo partner={p} />
            <p className="label-caps mt-4 text-navy/80">
              {t(`partners.tiers.${p.tier}`)}
            </p>
          </div>
          <div className="md:col-span-8">
            <SampleProse paragraphs={pickParagraphs(p.description, locale)} />
            <UnderConstruction
              compact
              title={t("partners.websiteSoon")}
              className="mt-8"
            />
          </div>
        </Container>
      </Section>
    </>
  );
}
