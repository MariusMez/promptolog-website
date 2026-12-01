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
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      type: "website",
      locale: t.meta.ogLocale,
      url: `${base}/${lang}/`,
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
