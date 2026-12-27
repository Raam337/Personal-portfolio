import { en, type Labels } from "./en";
import type { Locale } from "./locales";
import { lv } from "./lv";

const labels: Record<Locale, Labels> = { en, lv };

export function getLabels(locale: Locale) {
  return labels[locale];
}
