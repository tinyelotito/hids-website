import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getResources, resourceCategoryOrder } from "@/lib/content";
import { formatDate, pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleText } from "@/components/ui/SampleText";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("resources");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/resources",
    locale,
  });
}

export default async function ResourcesPage() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const resources = getResources();
  const groups = resourceCategoryOrder
    .map((cat) => ({ cat, items: resources.filter((r) => r.category === cat) }))
    .filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        label={t("resources.label")}
        title={t("resources.title")}
        intro={t("resources.intro")}
      >
        {/* Quick links to each category */}
        <nav
          aria-label={t("resources.title")}
          className="mt-8 flex flex-wrap gap-2"
        >
          {groups.map((g) => (
            <a
              key={g.cat}
              href={`#${g.cat}`}
              className="border border-navy/25 px-4 py-2 font-sans text-[0.8125rem] text-navy transition-colors hover:border-gold hover:bg-parchment"
            >
              {t(`resources.categories.${g.cat}`)}
            </a>
          ))}
        </nav>
      </PageHeader>
      <Section>
        <Container className="flex flex-col gap-16">
          {groups.map((g) => (
            <FadeIn key={g.cat}>
              <section
                id={g.cat}
                aria-labelledby={`${g.cat}-heading`}
                className="grid scroll-mt-24 gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-4">
                  <h2 id={`${g.cat}-heading`} className="text-3xl">
                    {t(`resources.categories.${g.cat}`)}
                  </h2>
                  <div aria-hidden className="mt-4 h-px w-10 bg-gold" />
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                  {g.items.map((r) => (
                    <li
                      key={r.slug}
                      className="flex flex-col border border-navy/15 bg-ivory p-6"
                    >
                      <BookOpen
                        aria-hidden
                        className="size-5 text-gold"
                        strokeWidth={1.5}
                      />
                      <h3 className="mt-4 text-xl">
                        <SampleText text={pick(r.title, locale)} />
                      </h3>
                      <p className="mt-2 flex-1 text-base text-ink/85">
                        <SampleText text={pick(r.summary, locale)} />
                      </p>
                      <p className="mt-4 font-sans text-xs text-ink/75">
                        {t("resources.lastChecked", {
                          date: formatDate(r.lastChecked, locale),
                        })}
                      </p>
                      <UnderConstruction
                        compact
                        title={t("resources.guideSoon")}
                        className="mt-3 self-start"
                      />
                    </li>
                  ))}
                </ul>
              </section>
            </FadeIn>
          ))}
        </Container>
      </Section>
    </>
  );
}
