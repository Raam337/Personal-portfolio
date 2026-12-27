import type { Metadata } from "next";
import { getLabels } from "@/lib/i18n";
import { defaultLocale } from "@/lib/i18n/locales";
import { siteMetadata } from "@/lib/site";

export const metadata: Metadata = { ...siteMetadata, title: getLabels(defaultLocale).siteTitle };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={defaultLocale}>
      <body>{children}</body>
    </html>
  );
}
