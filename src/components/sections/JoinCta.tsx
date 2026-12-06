import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";
import { FadeIn } from "@/components/ui/FadeIn";

export async function JoinCta() {
  const t = await getTranslations("home");
  return (
    <Section tone="navy" labelledBy="join-cta">
      <Container narrow>
        <FadeIn className="flex flex-col items-center text-center">
          <span className="grid size-20 place-items-center rounded-full border border-gold/70">
            <Crest className="h-12 w-auto" />
          </span>
          <p className="label-caps mt-8 text-ivory/85">{t("joinLabel")}</p>
          <h2 id="join-cta" className="mt-4 text-4xl text-ivory md:text-5xl">
            {t("joinTitle")}
          </h2>
          <div aria-hidden className="mt-6 h-px w-14 bg-gold" />
          <p className="mt-6 max-w-[56ch] text-lg text-ivory/90">
            {t("joinText")}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <ButtonLink href="/join" variant="light">
              {t("joinButton")}
            </ButtonLink>
            <ButtonLink href="/partners#partner-form" variant="onNavy">
              {t("partnerButton")}
            </ButtonLink>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
