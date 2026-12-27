import type { Metadata } from "next";
import { getLabels } from "@/lib/i18n";
import { defaultLocale, locales } from "@/lib/i18n/locales";
import { exo, siteMetadata } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = { ...siteMetadata, title: getLabels(defaultLocale).notFoundTitle };

// One file serves every unknown address, so it shows all languages.
export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={`${exo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-10 p-6">
          {locales.map((locale, index) => {
            const labels = getLabels(locale);
            const Heading = index === 0 ? "h1" : "h2";
            return (
              <section key={locale} lang={locale} className="flex flex-col items-start gap-2">
                <Heading className="text-3xl font-bold">{labels.notFoundTitle}</Heading>
                {/* A full page load, because this page is outside the app's layouts. */}
                <a href={`/${locale}`} className="py-2 underline underline-offset-4">
                  {labels.notFoundLink}
                </a>
              </section>
            );
          })}
        </main>
      </body>
    </html>
  );
}
