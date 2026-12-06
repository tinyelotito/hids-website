import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Container";
import { Crest } from "@/components/ui/Crest";
import {
  Checkbox,
  FormField,
  Input,
  Select,
  Textarea,
} from "@/components/ui/FormField";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { PullQuote } from "@/components/ui/PullQuote";
import { Rule } from "@/components/ui/Rule";
import { SampleText } from "@/components/ui/SampleText";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { UnderConstruction } from "@/components/ui/UnderConstruction";

// Hidden review page: not linked from the menu, and blocked in robots.txt.
export const metadata: Metadata = {
  title: "Style guide",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "ivory", value: "#FAF7F0", use: "Page background" },
  { name: "parchment", value: "#EFE8D8", use: "Cards, alternating sections" },
  { name: "navy", value: "#0F1F3D", use: "Headings, primary buttons, footer" },
  { name: "gold", value: "#B08D3C", use: "Rules, icons, decoration only" },
  { name: "ink", value: "#1A1A1A", use: "Body text" },
  { name: "error", value: "#9B1C1C", use: "Form errors only" },
];

export default async function StyleguidePage() {
  const t = await getTranslations();
  return (
    <>
      <PageHeader
        label="HIDS"
        title={t("styleguide.title")}
        intro={t("styleguide.intro")}
      />
      <Section>
        <Container className="flex flex-col gap-20">
          <div>
            <SectionHeader title="Colours" />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {colours.map((c) => (
                <li key={c.name} className="border border-navy/15">
                  <div className="h-24" style={{ background: c.value }} />
                  <div className="p-4 font-sans text-sm">
                    <p className="font-semibold text-navy">{c.name}</p>
                    <p className="text-ink/80">
                      {c.value} · {c.use}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeader title="Typography" />
            <p className="label-caps text-navy/75">Label · Inter, small caps</p>
            <p className="mt-4 font-display text-6xl text-navy">
              EB Garamond headline
            </p>
            <h2 className="mt-4 text-4xl">Second-level heading</h2>
            <h3 className="mt-4 text-2xl">Third-level heading</h3>
            <p className="mt-6 max-w-[70ch]">
              Body text in Source Serif 4 at 17 to 18 pixels, line height about
              1.6, with a maximum width of about seventy characters. Türkçe
              karakterler: ş ğ ı İ ç ö ü Ş Ğ Ç Ö Ü.
            </p>
            <p className="smallcaps mt-4 text-xl text-navy">
              Garamond small caps · Şehir · Gelişim
            </p>
            <p className="mt-4 font-sans text-sm">
              Inter for interface text · Şubat · Ğ İ ı
            </p>
            <div className="prose-hids mt-8">
              <p className="drop-cap">
                Drop cap paragraph. Editorial pages open with a large initial
                letter to give long-form text a calm, formal start, in the
                manner of a printed university publication.
              </p>
            </div>
          </div>

          <div>
            <SectionHeader label="Section label" title="Section header" />
            <div className="flex flex-col gap-6">
              <Rule />
              <Rule variant="full" />
              <Rule variant="ornament" className="max-w-xs" />
            </div>
          </div>

          <div>
            <SectionHeader title="Buttons" />
            <div className="flex flex-wrap gap-4">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <ButtonLink href="/styleguide" variant="text">
                Text link <span aria-hidden>→</span>
              </ButtonLink>
              <Button disabled>Disabled</Button>
            </div>
            <div className="on-navy mt-6 flex flex-wrap gap-4 bg-navy p-6">
              <Button variant="light">Light</Button>
              <Button variant="onNavy">On navy</Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="text-2xl">Card</h3>
              <p className="mt-2 text-base">Ivory card with a thin border.</p>
            </Card>
            <Card tone="parchment" interactive>
              <h3 className="text-2xl">Interactive card</h3>
              <p className="mt-2 text-base">
                Parchment, with a gold border on hover.
              </p>
            </Card>
            <ImagePlaceholder label={t("common.photoToCome")} />
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <PullQuote cite="Attribution">
              A pull quote for editorial pages.
            </PullQuote>
            <div className="flex flex-col gap-4">
              <p>
                <SampleText text="[SAMPLE] Text marked as sample content." />
              </p>
              <UnderConstruction
                title={t("construction.title")}
                text={t("construction.forms")}
              />
              <UnderConstruction
                compact
                title={t("common.comingSoon")}
                className="self-start"
              />
              <Crest
                className="h-20 w-auto self-start"
                title="Placeholder crest"
              />
            </div>
          </div>

          <div className="grid max-w-2xl gap-6">
            <SectionHeader title="Form fields" />
            <FormField
              id="sg-input"
              label="Text input"
              help="Helper text under the label."
              required
            >
              <Input id="sg-input" />
            </FormField>
            <FormField
              id="sg-error"
              label="Field with an error"
              error="This field is required."
              required
            >
              <Input id="sg-error" invalid aria-describedby="sg-error-error" />
            </FormField>
            <FormField id="sg-select" label="Select">
              <Select id="sg-select" defaultValue="">
                <option value="">Please choose</option>
                <option>Option</option>
              </Select>
            </FormField>
            <FormField id="sg-textarea" label="Textarea">
              <Textarea id="sg-textarea" />
            </FormField>
            <Checkbox id="sg-check" label="Checkbox label" />
          </div>
        </Container>
      </Section>
    </>
  );
}
