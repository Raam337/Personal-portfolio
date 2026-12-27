import type { Metadata } from "next";
import { Exo } from "next/font/google";

export const exo = Exo({
  variable: "--font-exo",
  subsets: ["latin", "latin-ext"], // latin-ext covers Latvian
});

/** Shared by every page. */
export const siteMetadata: Metadata = {
  metadataBase: new URL("https://rf-dev.site"),
  // Keeps previews out of search results. Remove at launch (issue #20).
  robots: { index: false, follow: false },
};
