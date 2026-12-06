import { getLocale, getTranslations } from "next-intl/server";
import { presidentQuote, story } from "@/content/sample/about";
import { pick, pickParagraphs } from "@/lib/i18n";
import type { Locale } from "@/i18n/routing";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PullQuote } from "@/components/ui/PullQuote";
import { SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function AboutTeaser() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  return (
    <Section tone="parchment" labelledBy="about-teaser">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-5">
          <SectionHeader
            id="about-teaser"
            label={t("home.aboutLabel")}
            title={t("home.aboutTitle")}
          />
          <ButtonLink href="/about" variant="text">
            {t("home.aboutLink")} <span aria-hidden>→</span>
          </ButtonLink>
        </FadeIn>
        <FadeIn className="space-y-10 lg:col-span-7" delay={0.1}>
          <p className="max-w-[62ch] text-lg md:text-xl">
            <SampleText text={pickParagraphs(story, locale)[0]} />
          </p>
          <PullQuote cite={t("about.signatureRole")}>
            <SampleText text={pick(presidentQuote, locale)} />
          </PullQuote>
        </FadeIn>
      </Container>
    </Section>
  );
}
