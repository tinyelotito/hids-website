import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { getCommission, getCommissions, getNews, getTeam } from "@/lib/content";
import { pick, pickParagraphs, plain } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { NewsCard } from "@/components/sections/NewsCard";
import { ButtonLink } from "@/components/ui/Button";
import { CommissionIcon, roman } from "@/components/ui/CommissionIcon";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleProse, SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function generateStaticParams() {
  return getCommissions().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/commissions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCommission(slug);
  if (!c) return {};
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: pick(c.name, locale),
    description: plain(pick(c.summary, locale)),
    path: `/commissions/${slug}`,
    locale,
  });
}

export default async function CommissionPage({
  params,
}: PageProps<"/[locale]/commissions/[slug]">) {
  const { slug } = await params;
  const c = getCommission(slug);
  if (!c) notFound();
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const lead = getTeam().find((m) => m.commission === c.slug);
  const related = getNews(c.slug).slice(0, 3);
  const others = getCommissions().filter((o) => o.slug !== c.slug);

  return (
    <>
      <PageHeader
        label={t("commissions.number", { number: roman(c.number) })}
        title={pick(c.name, locale)}
        intro={<SampleText text={pick(c.summary, locale)} />}
      />

      <Section>
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <FadeIn>
              <h2 className="text-3xl">{t("commissions.purpose")}</h2>
              <div aria-hidden className="mt-4 mb-6 h-px w-10 bg-gold" />
              <SampleProse
                paragraphs={pickParagraphs(c.purpose, locale)}
                dropCap
              />
            </FadeIn>
            <FadeIn className="mt-14">
              <h2 className="text-3xl">{t("commissions.activities")}</h2>
              <div aria-hidden className="mt-4 mb-6 h-px w-10 bg-gold" />
              <ul className="border-b border-navy/15">
                {c.activities.map((a) => (
                  <li
                    key={a.en}
                    className="flex items-center gap-4 border-t border-navy/15 py-4"
                  >
                    <span
                      aria-hidden
                      className="size-1.5 shrink-0 rotate-45 bg-gold"
                    />
                    <span>
                      <SampleText text={pick(a, locale)} />
                    </span>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <aside className="flex flex-col gap-8 lg:col-span-5">
            <FadeIn className="border border-navy/15 bg-parchment p-7">
              <CommissionIcon slug={c.slug} className="size-8 text-gold" />
              <h2 className="label-caps mt-6 text-navy/80">
                {t("commissions.lead")}
              </h2>
              {lead && (
                <div className="mt-4 flex items-center gap-4">
                  <ImagePlaceholder
                    label={t("common.photoToCome")}
                    ratio="aspect-square"
                    className="w-20 shrink-0"
                    showLabel={false}
                  />
                  <div>
                    <p className="font-display text-xl text-navy">
                      <SampleText text={lead.name} />
                    </p>
                    <p className="font-sans text-sm text-ink/80">
                      {pick(lead.role, locale)}
                    </p>
                  </div>
                </div>
              )}
            </FadeIn>
            <FadeIn delay={0.08} className="border border-navy/15 p-7">
              <h2 className="label-caps text-navy/80">
                {t("commissions.projects")}
              </h2>
              <ul className="mt-4 space-y-5">
                {c.projects.map((p) => (
                  <li key={p.title.en}>
                    <h3 className="text-xl">
                      <SampleText text={pick(p.title, locale)} />
                    </h3>
                    <p className="mt-1 text-base text-ink/85">
                      <SampleText text={pick(p.summary, locale)} />
                    </p>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </aside>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section tone="parchment" labelledBy="related-news">
          <Container>
            <FadeIn>
              <SectionHeader
                id="related-news"
                title={t("commissions.relatedNews")}
                action={
                  <ButtonLink href="/news" variant="text">
                    {t("home.newsLink")} <span aria-hidden>→</span>
                  </ButtonLink>
                }
              />
            </FadeIn>
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
              {related.map((post) => (
                <FadeIn as="li" key={post.slug}>
                  <NewsCard post={post} commissionName={pick(c.name, locale)} />
                </FadeIn>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      <Section labelledBy="other-commissions">
        <Container>
          <SectionHeader
            id="other-commissions"
            title={t("commissions.others")}
          />
          <ul className="grid gap-px border border-navy/15 bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} className="bg-ivory">
                <Link
                  href={`/commissions/${o.slug}`}
                  className="group flex h-full flex-col gap-3 p-6 transition-colors hover:bg-parchment"
                >
                  <span className="font-display text-2xl text-navy/80">
                    {roman(o.number)}
                  </span>
                  <span className="font-display text-xl text-navy">
                    <span className="link-underline">
                      {pick(o.name, locale)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
