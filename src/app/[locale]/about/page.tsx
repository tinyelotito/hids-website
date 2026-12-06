import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import {
  mission,
  presidentLetter,
  presidentQuote,
  story,
  timeline,
  values,
  vision,
} from "@/content/sample/about";
import { pick, pickParagraphs } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { PullQuote } from "@/components/ui/PullQuote";
import { SampleProse, SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("about");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/about",
    locale,
  });
}

export default async function AboutPage() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;

  return (
    <>
      <PageHeader label={t("about.label")} title={t("about.title")} />

      {/* Mission and vision */}
      <Section>
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            {
              label: t("about.missionLabel"),
              body: pickParagraphs(mission, locale),
            },
            {
              label: t("about.visionLabel"),
              body: pickParagraphs(vision, locale),
            },
          ].map((block, i) => (
            <FadeIn
              key={block.label}
              delay={i * 0.08}
              className="border-t-2 border-navy pt-8"
            >
              <h2 className="text-3xl">{block.label}</h2>
              <div aria-hidden className="mt-4 h-px w-10 bg-gold" />
              {block.body.map((p) => (
                <p
                  key={p}
                  className="mt-5 font-display text-xl leading-relaxed text-navy md:text-2xl"
                >
                  <SampleText text={p} />
                </p>
              ))}
            </FadeIn>
          ))}
        </Container>
      </Section>

      {/* Story */}
      <Section tone="parchment" labelledBy="story-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-7">
            <SectionHeader id="story-heading" title={t("about.storyLabel")} />
            <SampleProse paragraphs={pickParagraphs(story, locale)} dropCap />
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-5">
            <ImagePlaceholder
              label={t("common.photoToCome")}
              ratio="aspect-[4/5]"
            />
          </FadeIn>
        </Container>
      </Section>

      {/* Values */}
      <Section labelledBy="values-heading">
        <Container>
          <FadeIn>
            <SectionHeader
              id="values-heading"
              label={t("about.valuesLabel")}
              title={t("about.valuesTitle")}
            />
          </FadeIn>
          <ul className="grid gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <FadeIn
                as="li"
                key={v.title.en}
                delay={i * 0.06}
                className="bg-ivory p-7"
              >
                <p className="font-display text-4xl text-navy/80">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 text-2xl">
                  <SampleText text={pick(v.title, locale)} />
                </h3>
                <p className="mt-2 text-base text-ink/85">
                  <SampleText text={pick(v.text, locale)} />
                </p>
              </FadeIn>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Letter from the President */}
      <Section tone="parchment" labelledBy="letter-heading">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-4">
            <ImagePlaceholder
              label={t("common.photoToCome")}
              ratio="aspect-[4/5]"
              className="max-w-sm"
            />
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-8">
            <SectionHeader
              id="letter-heading"
              label={t("about.letterLabel")}
              title={t("about.letterTitle")}
            />
            <SampleProse paragraphs={pickParagraphs(presidentLetter, locale)} />
            <PullQuote className="mt-10" cite={t("about.signatureRole")}>
              <SampleText text={pick(presidentQuote, locale)} />
            </PullQuote>
          </FadeIn>
        </Container>
      </Section>

      {/* Timeline */}
      <Section labelledBy="timeline-heading">
        <Container narrow>
          <FadeIn>
            <SectionHeader
              id="timeline-heading"
              label={t("about.timelineLabel")}
              title={t("about.timelineTitle")}
            />
          </FadeIn>
          <ol className="relative border-l border-gold/70 pl-8">
            {timeline.map((item, i) => (
              <FadeIn
                as="li"
                key={i}
                delay={i * 0.06}
                className="relative pb-10 last:pb-0"
              >
                <span
                  aria-hidden
                  className="absolute top-2 -left-[2.3rem] size-2.5 rotate-45 border border-gold bg-ivory"
                />
                <p className="label-caps text-navy/75">
                  {pick(item.year, locale)}
                </p>
                <p className="mt-2 font-display text-2xl text-navy">
                  <SampleText text={pick(item.text, locale)} />
                </p>
              </FadeIn>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}
