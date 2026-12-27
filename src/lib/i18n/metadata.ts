import type { Metadata } from "next";
import { defaultLocale, locales, switchLocale, type Locale } from "./locales";

/** Canonical and hreflang links for a page. `path` leaves out the language, such as `/projects`. */
export function getAlternates(locale: Locale, path = ""): Metadata["alternates"] {
  return {
    canonical: switchLocale(path, locale),
    languages: {
      ...Object.fromEntries(locales.map((item) => [item, switchLocale(path, item)])),
      "x-default": switchLocale(path, defaultLocale),
    },
  };
}
