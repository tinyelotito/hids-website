import { FileWarning } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import type { LegalSection } from "@/content/legal";
import { formatDate, pick } from "@/lib/i18n";
import type { Locale } from "@/i18n/routing";
import { Container, Section } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";

/** Shared layout for the privacy and cookie notices (both are DRAFTS). */
export async function LegalPage({
  title,
  sections,
  updated,
}: {
  title: string;
  sections: LegalSection[];
  updated: string;
}) {
  const t = await getTranslations("legal");
  const locale = (await getLocale()) as Locale;
  return (
    <>
      <PageHeader
        label={t("label")}
        title={title}
        intro={t("updated", { date: formatDate(updated, locale) })}
      />
      <Section>
        <Container narrow>
          <div
            role="note"
            className="mb-12 flex gap-4 border border-navy/25 bg-parchment p-6"
          >
            <FileWarning
              aria-hidden
              className="mt-0.5 size-6 shrink-0 text-gold"
              strokeWidth={1.5}
            />
            <div>
              <p className="label-caps text-navy">{t("draftTitle")}</p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink/85">
                {t("draftText")}
              </p>
            </div>
          </div>
          <div className="prose-hids">
            {sections.map((s) => (
              <section key={s.heading.en}>
                <h2>{pick(s.heading, locale)}</h2>
                {s.paragraphs.map((p) => (
                  <p key={p.en} className="mt-4">
                    {pick(p, locale)}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
