import type { Metadata, Viewport } from "next";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource-variable/atkinson-hyperlegible-mono";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "../globals.css";
import { site, base } from "@/lib/site";
import { LOCALES, getDict, isLocale, DEFAULT_LOCALE, HTML_LANG, RTL } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  const t = getDict(isLocale(lang) ? lang : DEFAULT_LOCALE);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `${base}/${lang}/`,
      languages: Object.fromEntries([...LOCALES.map((l) => [HTML_LANG[l] ?? l, `${base}/${l}/`]), ["x-default", `${base}/`]]),
    },
    applicationName: site.name,
    authors: [{ name: "MariusMez", url: "https://github.com/MariusMez" }],
    creator: "MariusMez",
    category: "software",
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      siteName: site.name,
      locale: t.meta.ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => getDict(l).meta.ogLocale),
      url: `${base}/${lang}/`,
      images: [{ url: `${base}/og/${lang}.jpg`, width: 1200, height: 630, alt: t.meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: [`${base}/og/${lang}.jpg`],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a0f17",
};

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={HTML_LANG[lang] ?? lang} dir={RTL.includes(lang) ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
