import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Problem } from "@/components/Problem";
import { Steps } from "@/components/Steps";
import { Features } from "@/components/Features";
import { Tour } from "@/components/Tour";
import { Offline } from "@/components/Offline";
import { Shortcuts, Faq, Download, Footer } from "@/components/Closing";
import { getDict, isLocale, DEFAULT_LOCALE } from "@/lib/i18n";
import { jsonLd } from "@/lib/seo";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = getDict(lang);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(t, lang)).replace(/</g, "\\u003c") }}
      />
      <Nav t={t} lang={lang} />
      <main>
        <Hero t={t} />
        <Marquee t={t} />
        <Problem t={t} />
        <Steps t={t} />
        <Features t={t} />
        <Tour t={t} />
        <Offline t={t} />
        <Shortcuts t={t} />
        <Faq t={t} />
        <Download t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
