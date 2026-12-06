import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Languages,
  MapPin,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  getAllEvents,
  getCommission,
  getEvent,
  getEventsSplit,
} from "@/lib/content";
import {
  formatDate,
  formatTime,
  pick,
  pickParagraphs,
  plain,
} from "@/lib/i18n";
import { pageMetadata, siteUrl } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleProse, SampleText } from "@/components/ui/SampleText";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export function generateStaticParams() {
  return getAllEvents().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) return {};
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: plain(pick(e.title, locale)),
    description: plain(pickParagraphs(e.description, locale)[0] ?? ""),
    path: `/events/${slug}`,
    locale,
  });
}

export default async function EventPage({
  params,
}: PageProps<"/[locale]/events/[slug]">) {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) notFound();
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const { past } = await getEventsSplit();
  const isPast = past.some((p) => p.slug === e.slug);
  const commission = e.commission ? getCommission(e.commission) : undefined;

  // Structured data for search engines (schema.org Event).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: plain(pick(e.title, locale)),
    startDate: e.startDate,
    ...(e.endDate && { endDate: e.endDate }),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: plain(pick(e.place, locale)),
      address: "Ankara, Türkiye",
    },
    description: plain(pickParagraphs(e.description, locale).join(" ")),
    organizer: {
      "@type": "Organization",
      name: t("meta.siteName"),
      url: siteUrl,
    },
    inLanguage: e.eventLanguage === "both" ? ["en", "tr"] : e.eventLanguage,
  };

  const details = [
    {
      icon: CalendarDays,
      label: t("events.date"),
      value: formatDate(e.startDate, locale),
    },
    {
      icon: Clock,
      label: t("events.time"),
      value: `${formatTime(e.startDate, locale)}${e.endDate ? ` – ${formatTime(e.endDate, locale)}` : ""}`,
    },
    {
      icon: MapPin,
      label: t("events.place"),
      value: <SampleText text={pick(e.place, locale)} />,
    },
    {
      icon: Languages,
      label: t("events.eventLanguage"),
      value: t(`events.languages.${e.eventLanguage}`),
    },
    ...(commission
      ? [
          {
            icon: Users,
            label: t("events.commission"),
            value: pick(commission.name, locale),
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader
        label={formatDate(e.startDate, locale)}
        title={<SampleText text={pick(e.title, locale)} />}
      >
        <ButtonLink href="/events" variant="text" className="mt-6">
          <ArrowLeft aria-hidden className="size-4" /> {t("events.back")}
        </ButtonLink>
      </PageHeader>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <FadeIn>
              <ImagePlaceholder
                label={t("common.photoToCome")}
                ratio="aspect-[16/9]"
              />
            </FadeIn>
            <FadeIn className="mt-10">
              <SampleProse
                paragraphs={pickParagraphs(e.description, locale)}
                dropCap
              />
            </FadeIn>
          </div>

          <aside className="lg:col-span-5">
            <FadeIn className="border border-navy/15 bg-parchment p-7 lg:sticky lg:top-24">
              <h2 className="label-caps text-navy/80">{t("events.details")}</h2>
              <dl className="mt-5 divide-y divide-navy/10">
                {details.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4 py-4">
                    <Icon
                      aria-hidden
                      className="mt-0.5 size-5 shrink-0 text-gold"
                      strokeWidth={1.5}
                    />
                    <div>
                      <dt className="font-sans text-xs font-semibold tracking-wide text-navy/80 uppercase">
                        {label}
                      </dt>
                      <dd className="mt-1 text-base">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="mt-6 flex flex-col gap-3">
                {isPast ? (
                  <p className="font-sans text-sm text-ink/80">
                    {t("events.pastNotice")}
                  </p>
                ) : (
                  <>
                    <span
                      className="inline-flex min-h-11 items-center justify-center border border-navy/30 px-6 py-3 font-sans text-[0.8125rem] font-semibold tracking-[0.08em] text-navy/70 uppercase"
                      aria-disabled="true"
                    >
                      {t("events.signUpSoon")}
                    </span>
                    <UnderConstruction
                      compact
                      title={t("construction.title")}
                      className="self-start"
                    />
                  </>
                )}
              </div>
            </FadeIn>
          </aside>
        </Container>
      </Section>
    </>
  );
}
