export const locales = ["en", "lv"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Each language's own name, as shown in the language switch. */
export const localeNames: Record<Locale, string> = { en: "English", lv: "Latviešu" };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** The same page in another language: `/en/projects` becomes `/lv/projects`. */
export function switchLocale(pathname: string, locale: Locale) {
  const [, first, ...rest] = pathname.split("/");
  return `/${[locale, ...(isLocale(first) ? rest : [first, ...rest])].filter(Boolean).join("/")}`;
}
