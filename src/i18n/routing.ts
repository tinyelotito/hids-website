import { defineRouting } from "next-intl/routing";

/** Supported languages. English is the default. */
export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",
});

export type Locale = (typeof routing.locales)[number];
