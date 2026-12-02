import type { Metadata } from "next";
import { site, base } from "@/lib/site";
import { LOCALES, HTML_LANG, getDict } from "@/lib/i18n";

const en = getDict("en");

// "/" is the language chooser (hreflang x-default): it redirects to the visitor's language.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: en.meta.title,
  description: en.meta.description,
  alternates: {
    canonical: `${base}/`,
    languages: { ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l] ?? l, `${base}/${l}/`])), "x-default": `${base}/` },
  },
  openGraph: {
    title: en.meta.title,
    description: en.meta.description,
    type: "website",
    siteName: site.name,
    url: `${base}/`,
    images: [{ url: `${base}/og/en.jpg`, width: 1200, height: 630, alt: en.meta.title }],
  },
  twitter: { card: "summary_large_image", images: [`${base}/og/en.jpg`] },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "#0a0f17", color: "#e8ecf3", fontFamily: "system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
