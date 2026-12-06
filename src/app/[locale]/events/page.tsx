import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getEventsSplit } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { EventsLedger } from "@/components/sections/EventsLedger";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("events");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/events",
    locale,
  });
}

export default async function EventsPage() {
  const t = await getTranslations();
  const { upcoming, past } = await getEventsSplit();

  return (
    <>
      <PageHeader
        label={t("events.label")}
        title={t("events.title")}
        intro={t("events.intro")}
      />

      <Section labelledBy="upcoming-heading">
        <Container>
          <FadeIn>
            <SectionHeader id="upcoming-heading" title={t("events.upcoming")} />
          </FadeIn>
          {upcoming.length > 0 ? (
            <EventsLedger events={upcoming} />
          ) : (
            <p className="text-lg">{t("events.noUpcoming")}</p>
          )}
        </Container>
      </Section>

      {past.length > 0 && (
        <Section tone="parchment" labelledBy="past-heading">
          <Container>
            <FadeIn>
              <SectionHeader id="past-heading" title={t("events.past")} />
            </FadeIn>
            <EventsLedger events={past} />
          </Container>
        </Section>
      )}

      <Section labelledBy="gallery-heading">
        <Container>
          <FadeIn>
            <SectionHeader id="gallery-heading" title={t("events.gallery")} />
            <UnderConstruction
              title={t("construction.title")}
              text={t("construction.gallery")}
              className="mb-10 max-w-2xl"
            />
          </FadeIn>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {Array.from({ length: 6 }, (_, i) => (
              <FadeIn
                as="li"
                key={i}
                delay={i * 0.04}
                className={
                  i === 0 ? "col-span-2 row-span-2 md:col-span-2" : undefined
                }
              >
                <ImagePlaceholder
                  label={t("common.photoToCome")}
                  ratio={
                    i === 0
                      ? "aspect-square md:aspect-[4/3] h-full"
                      : "aspect-square"
                  }
                  showLabel={i === 0}
                />
              </FadeIn>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
