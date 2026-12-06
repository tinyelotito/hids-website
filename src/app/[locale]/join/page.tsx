import { Send } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getCommissions } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { JoinForm } from "@/components/forms/JoinForm";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("join");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/join",
    locale,
  });
}

export default async function JoinPage() {
  const t = await getTranslations();
  const commissions = getCommissions().map((c) => ({
    slug: c.slug,
    name: c.name,
  }));
  const reasons = ["one", "two", "three"] as const;

  const botCard = (
    <div className="on-navy mt-8 bg-navy p-7 text-left text-ivory">
      <Send aria-hidden className="size-6 text-gold" strokeWidth={1.5} />
      <h3 className="mt-4 text-2xl text-ivory">{t("join.botTitle")}</h3>
      <p className="mt-2 text-base text-ivory/90">{t("join.botText")}</p>
      <p className="mt-5 inline-flex items-center gap-2 border border-dashed border-ivory/40 px-3 py-1.5 font-sans text-xs tracking-wide text-ivory/90">
        {t("construction.bot")}
      </p>
    </div>
  );

  return (
    <>
      <PageHeader
        label={t("join.label")}
        title={t("join.title")}
        intro={t("join.intro")}
      />

      <Section labelledBy="why-heading">
        <Container>
          <FadeIn>
            <SectionHeader
              id="why-heading"
              label={t("join.whyLabel")}
              title={t("join.whyTitle")}
            />
          </FadeIn>
          <ol className="grid gap-10 md:grid-cols-3">
            {reasons.map((r, i) => (
              <FadeIn
                as="li"
                key={r}
                delay={i * 0.08}
                className="border-t-2 border-navy pt-6"
              >
                <p className="font-display text-5xl text-navy/80">{i + 1}</p>
                <h3 className="mt-4 text-2xl">
                  <SampleText text={t(`join.reasons.${r}Title`)} />
                </h3>
                <p className="mt-2 text-base text-ink/85">
                  <SampleText text={t(`join.reasons.${r}Text`)} />
                </p>
              </FadeIn>
            ))}
          </ol>
        </Container>
      </Section>

      <Section tone="parchment" labelledBy="join-form-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-4">
            <SectionHeader
              id="join-form-heading"
              label={t("join.formLabel")}
              title={t("join.formTitle")}
            />
            <UnderConstruction
              title={t("construction.title")}
              text={t("construction.forms")}
            />
            {botCard}
          </FadeIn>
          <FadeIn
            delay={0.08}
            className="border border-navy/15 bg-ivory p-6 sm:p-8 lg:col-span-8"
          >
            <JoinForm commissions={commissions} />
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
