import { AtSign, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/site";
import type { Locale } from "@/i18n/routing";
import { ContactForm } from "@/components/forms/ContactForm";
import { Container, Section } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { PageHeader } from "@/components/ui/PageHeader";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("contact");
  const locale = (await getLocale()) as Locale;
  return pageMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    path: "/contact",
    locale,
  });
}

export default async function ContactPage() {
  const t = await getTranslations();
  const items = [
    {
      icon: Mail,
      label: t("contact.emailLabel"),
      text: t("contact.emailSoon"),
      soon: true,
    },
    {
      icon: AtSign,
      label: t("contact.socialLabel"),
      text: t("contact.socialSoon"),
      soon: true,
    },
    {
      icon: MapPin,
      label: t("contact.addressLabel"),
      text: t("contact.address"),
      soon: false,
    },
  ];
  return (
    <>
      <PageHeader
        label={t("contact.label")}
        title={t("contact.title")}
        intro={t("contact.intro")}
      />
      <Section>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <FadeIn className="lg:col-span-4">
            <h2 className="sr-only">{t("contact.title")}</h2>
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {items.map(({ icon: Icon, label, text, soon }) => (
                <li key={label} className="flex gap-4 py-6">
                  <Icon
                    aria-hidden
                    className="mt-1 size-5 shrink-0 text-gold"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h3 className="label-caps text-navy/80">{label}</h3>
                    <p className="mt-2 text-base">{text}</p>
                    {soon && (
                      <UnderConstruction
                        compact
                        title={t("common.comingSoon")}
                        className="mt-3"
                      />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.08} className="lg:col-span-8">
            <h2 className="text-3xl">{t("contact.formTitle")}</h2>
            <div aria-hidden className="mt-4 mb-8 h-px w-10 bg-gold" />
            <div className="border border-navy/15 bg-parchment/50 p-6 sm:p-8">
              <ContactForm />
            </div>
          </FadeIn>
        </Container>
      </Section>
    </>
  );
}
