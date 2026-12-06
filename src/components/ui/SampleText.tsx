import { useTranslations } from "next-intl";
import { parseSample } from "@/lib/i18n";
import { cn } from "./cn";

/**
 * Renders text that may start with the "[SAMPLE]" marker. The marker is shown
 * as a small, tidy tag so visitors know the text is a placeholder.
 */
export function SampleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const t = useTranslations("common");
  const { isSample, text: clean } = parseSample(text);
  if (!isSample) return <>{clean}</>;
  return (
    <>
      <SampleTag
        label={t("sample")}
        title={t("sampleTitle")}
        className={className}
      />
      {clean}
    </>
  );
}

export function SampleTag({
  label,
  title,
  className,
}: {
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <span
      title={title}
      className={cn(
        "mr-2 inline-block -translate-y-[0.15em] rounded-[2px] border border-navy/30 px-1.5 py-px align-middle font-sans text-[0.625rem] leading-normal font-semibold tracking-[0.14em] text-navy/80 uppercase",
        className,
      )}
    >
      {label}
    </span>
  );
}

/**
 * Several paragraphs of possibly-sample text. One "Sample" tag is shown above
 * the block (instead of one per paragraph), which keeps long text calm and lets
 * the first paragraph keep its drop cap.
 */
export function SampleProse({
  paragraphs,
  dropCap = false,
  className,
}: {
  paragraphs: string[];
  dropCap?: boolean;
  className?: string;
}) {
  const t = useTranslations("common");
  const parsed = paragraphs.map(parseSample);
  const anySample = parsed.some((p) => p.isSample);
  return (
    <div className={cn("prose-hids", className)}>
      {anySample && (
        <p>
          <SampleTag
            label={t("sample")}
            title={t("sampleTitle")}
            className="translate-y-0"
          />
        </p>
      )}
      {parsed.map((p, i) => (
        <p key={i} className={dropCap && i === 0 ? "drop-cap" : undefined}>
          {p.text}
        </p>
      ))}
    </div>
  );
}
