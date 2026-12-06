import { getTranslations } from "next-intl/server";
import { getPartners } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleTag } from "@/components/ui/SampleText";
import { PartnerLogo } from "./PartnerLogo";

export async function PartnerStrip() {
  const t = await getTranslations();
  const partners = getPartners().slice(0, 6);
  return (
    <Section tone="parchment" labelledBy="partners-heading">
      <Container>
        <FadeIn>
          <SectionHeader
            id="partners-heading"
            label={t("home.partnersLabel")}
            title={t("home.partnersTitle")}
            action={
              <ButtonLink href="/partners" variant="text">
                {t("home.partnersLink")} <span aria-hidden>→</span>
              </ButtonLink>
            }
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mb-6">
            <SampleTag
              label={t("common.sample")}
              title={t("common.sampleTitle")}
            />
            <span className="font-sans text-sm text-ink/80">
              {t("partners.logoToCome")}
            </span>
          </p>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/partners/${p.slug}`}
                  className="block grayscale transition-[filter,transform] duration-300 hover:-translate-y-0.5 hover:grayscale-0"
                >
                  <PartnerLogo
                    partner={p}
                    className="transition-colors duration-300 hover:border-gold"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </FadeIn>
      </Container>
    </Section>
  );
}
