import type { Metadata } from "next";
import { Exo } from "next/font/google";
import "./globals.css";

const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin", "latin-ext"], // latin-ext covers Latvian
});

export const metadata: Metadata = {
  title: "Robert Feldmanis | Web developer",
  // Keeps previews out of search results. Remove at launch (issue #20).
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${exo.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
