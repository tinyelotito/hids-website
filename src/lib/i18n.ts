import type { Locale } from "@/i18n/routing";
import type { LocalizedParagraphs, LocalizedString } from "./types";

/** Returns the Turkish text when asked for and available, otherwise English. */
export function pick(field: LocalizedString, locale: Locale): string {
  return (locale === "tr" && field.tr) || field.en;
}

export function pickParagraphs(
  field: LocalizedParagraphs,
  locale: Locale,
): string[] {
  return (locale === "tr" && field.tr?.length ? field.tr : field.en) ?? [];
}

const TIME_ZONE = "Europe/Istanbul";

/** "18 February 2027" / "18 Şubat 2027" */
export function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

/** "18:00" */
export function formatTime(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIME_ZONE,
  }).format(new Date(iso));
}

/** Parts used by the events ledger: day number, short month, weekday. */
export function dateParts(iso: string, locale: Locale) {
  const tag = locale === "tr" ? "tr-TR" : "en-GB";
  const d = new Date(iso);
  const get = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(tag, { ...o, timeZone: TIME_ZONE }).format(d);
  return {
    day: get({ day: "2-digit" }),
    month: get({ month: "short" }).replace(".", ""),
    year: get({ year: "numeric" }),
    weekday: get({ weekday: "long" }),
  };
}

const SAMPLE_PREFIX = "[SAMPLE]";

/**
 * Sample content starts with "[SAMPLE]". This splits the marker off so the UI
 * can show a small, tidy "Sample" tag instead of the raw marker.
 */
export function parseSample(text: string): { isSample: boolean; text: string } {
  if (text.startsWith(SAMPLE_PREFIX)) {
    return {
      isSample: true,
      text: text.slice(SAMPLE_PREFIX.length).trimStart(),
    };
  }
  return { isSample: false, text };
}

/** Plain text without the sample marker, for <title> and meta descriptions. */
export function plain(text: string): string {
  return parseSample(text).text;
}
