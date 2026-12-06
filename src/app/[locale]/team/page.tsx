import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { getTeam } from "@/lib/content";
import { pick } from "@/lib/i18n";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("team");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/team",
    locale,
  });
}

export default async function TeamPage() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const team = getTeam();
  const groups = [
    {
      key: "board",
      title: t("team.board"),
      members: team.filter((m) => m.group === "board"),
    },
    {
      key: "leads",
      title: t("team.leads"),
      members: team.filter((m) => m.group === "lead"),
    },
  ];

  return (
    <>
      <PageHeader
        label={t("team.label")}
        title={t("team.title")}
        intro={t("team.intro")}
      />
      {groups.map((g, gi) => (
        <Section
          key={g.key}
          tone={gi % 2 ? "parchment" : "ivory"}
          labelledBy={`team-${g.key}`}
        >
          <Container>
            <FadeIn>
              <SectionHeader id={`team-${g.key}`} title={g.title} />
            </FadeIn>
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {g.members.map((m, i) => (
                <FadeIn as="li" key={m.id} delay={i * 0.06}>
                  <article>
                    <ImagePlaceholder
                      label={t("common.photoToCome")}
                      ratio="aspect-[4/5]"
                    />
                    <h3 className="mt-5 text-2xl">
                      <SampleText text={m.name} />
                    </h3>
                    <p className="label-caps mt-2 text-[0.6875rem] text-navy/80">
                      {pick(m.role, locale)}
                    </p>
                    <div aria-hidden className="mt-4 h-px w-8 bg-gold" />
                    <p className="mt-4 text-base text-ink/85">
                      <SampleText text={pick(m.bio, locale)} />
                    </p>
                  </article>
                </FadeIn>
              ))}
            </ul>
          </Container>
        </Section>
      ))}
    </>
  );
}
