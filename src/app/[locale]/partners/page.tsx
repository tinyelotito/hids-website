import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getPartners, partnerTypeOrder } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { PartnerLogo } from "@/components/sections/PartnerLogo";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleTag } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("partners");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/partners",
    locale,
  });
}

export default async function PartnersPage() {
  const t = await getTranslations();
  const partners = getPartners();
  const groups = partnerTypeOrder
    .map((type) => ({ type, items: partners.filter((p) => p.type === type) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        label={t("partners.label")}
        title={t("partners.title")}
        intro={t("partners.intro")}
      >
        <p className="mt-6">
          <SampleTag
            label={t("common.sample")}
            title={t("common.sampleTitle")}
          />
          <span className="font-sans text-sm text-ink/80">
            {t("partners.logoToCome")}
          </span>
        </p>
      </PageHeader>

      <Section>
        <Container className="flex flex-col gap-16">
          {groups.map((g) => (
            <FadeIn key={g.type}>
              <section aria-labelledby={`group-${g.type}`}>
                <div className="mb-6 flex items-center gap-4">
                  <h2
                    id={`group-${g.type}`}
                    className="shrink-0 text-2xl md:text-3xl"
                  >
                    {t(`partners.types.${g.type}`)}
                  </h2>
                  <span aria-hidden className="h-px flex-1 bg-gold/60" />
                </div>
                <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {g.items.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/partners/${p.slug}`}
                        className="group block"
                      >
                        <PartnerLogo
                          partner={p}
                          className="grayscale transition-[border-color,filter,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-gold group-hover:grayscale-0"
                        />
                        <span className="mt-2 block font-sans text-xs tracking-wide text-ink/80">
                          {t(`partners.tiers.${p.tier}`)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          ))}
        </Container>
      </Section>

      <Section
        tone="parchment"
        id="partner-form"
        labelledBy="partner-form-heading"
        className="scroll-mt-20"
      >
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-5">
            <SectionHeader
              id="partner-form-heading"
              label={t("partners.formLabel")}
              title={t("partners.formTitle")}
            />
            <p className="text-lg text-ink/85">{t("partners.formText")}</p>
            <UnderConstruction
              title={t("construction.title")}
              text={t("construction.forms")}
              className="mt-8"
            />
          </FadeIn>
          <FadeIn
            delay={0.08}
            className="border border-navy/15 bg-ivory p-6 sm:p-8 lg:col-span-7"
          >
            <PartnerForm />
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
