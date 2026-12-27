import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageSwitch } from "@/components/language-switch";
import { getLabels } from "@/lib/i18n";
import { isLocale, locales } from "@/lib/i18n/locales";
import { exo, siteMetadata } from "@/lib/site";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const labels = getLabels(lang);
  return { ...siteMetadata, title: labels.siteTitle, description: labels.siteDescription };
}

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className={`${exo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <header className="mx-auto flex w-full max-w-3xl justify-end px-6 pt-4">
          <LanguageSwitch current={lang} label={getLabels(lang).languageSwitch} />
        </header>
        {children}
      </body>
    </html>
  );
}
