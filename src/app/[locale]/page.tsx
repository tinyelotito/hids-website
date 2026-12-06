import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getCommission, getEventsSplit, getNews } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { CommissionCards } from "@/components/sections/CommissionCards";
import { EventsLedger } from "@/components/sections/EventsLedger";
import { Hero } from "@/components/sections/Hero";
import { JoinCta } from "@/components/sections/JoinCta";
import { NewsCard } from "@/components/sections/NewsCard";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("meta");
  const locale = (await getLocale()) as Locale;
  return {
    ...pageMetadata({
      path: "/",
      locale,
      description: t("defaultDescription"),
    }),
    title: { absolute: t("siteName") },
  };
}

export default async function HomePage() {
  const t = await getTranslations();
  const { upcoming } = await getEventsSplit();
  const latest = getNews().slice(0, 3);
  const locale = (await getLocale()) as Locale;
  const commissionName = (slug: string) => {
    const c = getCommission(slug);
    return c ? pick(c.name, locale) : undefined;
  };

  // Structured data so search engines understand who the society is.
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t("meta.siteName"),
    alternateName: [t("meta.siteNameShort"), t("meta.siteNameAlt")],
    url: siteUrl,
    logo: `${siteUrl}/crest-placeholder.svg`,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "Hacettepe University",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
      />
      <Hero />
      <AboutTeaser />
      <CommissionCards />

      <Section tone="parchment" labelledBy="events-heading">
        <Container>
          <FadeIn>
            <SectionHeader
              id="events-heading"
              label={t("home.eventsLabel")}
              title={t("home.eventsTitle")}
              action={
                <ButtonLink href="/events" variant="text">
                  {t("home.eventsLink")} <span aria-hidden>→</span>
                </ButtonLink>
              }
            />
          </FadeIn>
          {upcoming.length > 0 ? (
            <EventsLedger events={upcoming.slice(0, 3)} />
          ) : (
            <p className="text-lg">{t("events.noUpcoming")}</p>
          )}
        </Container>
      </Section>

      <Section labelledBy="news-heading">
        <Container>
          <FadeIn>
            <SectionHeader
              id="news-heading"
              label={t("home.newsLabel")}
              title={t("home.newsTitle")}
              action={
                <ButtonLink href="/news" variant="text">
                  {t("home.newsLink")} <span aria-hidden>→</span>
                </ButtonLink>
              }
            />
          </FadeIn>
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
            {latest.map((post, i) => (
              <FadeIn as="li" key={post.slug} delay={i * 0.08}>
                <NewsCard
                  post={post}
                  commissionName={commissionName(post.commission)}
                />
              </FadeIn>
            ))}
          </ul>
        </Container>
      </Section>

      <PartnerStrip />
      <JoinCta />
    </>
  );
}
