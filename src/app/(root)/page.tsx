import { defaultLocale, localeNames } from "@/lib/i18n/locales";

// The bare domain opens English. On Cloudflare, `public/_redirects` does this before the page loads;
// this page does the same anywhere else, even without JavaScript.
export default function Root() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=/${defaultLocale}`} />
      <a href={`/${defaultLocale}`}>{localeNames[defaultLocale]}</a>
    </>
  );
}
