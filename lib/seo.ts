// Structured data (JSON-LD) and plain-text helpers shared by the pages, llms.txt and the sitemap.
import { site, base, releaseUrl, versionLabel } from "./site";
import { fill } from "./rich";
import { HTML_LANG, type Dict, type Locale } from "./i18n";

/** A dictionary string as plain text: inline tags removed, placeholders filled. */
export function plain(text: string): string {
  return fill(text.replace(/<\/?[a-z]+>/g, ""), { version: versionLabel, os: "macOS, Windows, Linux", first: "Windows", second: "Linux" }).replace(/\s+/g, " ").trim();
}

export const pageUrl = (lang: Locale) => `${site.url}${base}/${lang}/`;
export const ogImage = (lang: Locale) => `${site.url}${base}/og/${lang}.jpg`;

const FEATURES = ["capture", "search", "similar", "reusable", "tags", "ollama", "sources", "import", "activity"] as const;

/** The features as short "title: text" lines, for structured data and llms.txt. */
export function featureList(t: Dict): string[] {
  return FEATURES.map((k) => `${plain(t.features[k].title)} ${plain(t.features[k].text)}`);
}

/** WebSite, SoftwareApplication and FAQPage for one language page. */
export function jsonLd(t: Dict, lang: Locale) {
  const url = pageUrl(lang);
  const inLanguage = HTML_LANG[lang] ?? lang;
  const author = { "@type": "Person", name: "MariusMez", url: "https://github.com/MariusMez" };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}${base}/#website`,
        url: `${site.url}${base}/`,
        name: site.name,
        inLanguage,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#app`,
        name: site.name,
        url,
        description: plain(t.meta.description),
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Prompt manager",
        operatingSystem: "macOS, Windows, Linux",
        softwareVersion: site.version,
        releaseNotes: releaseUrl,
        downloadUrl: [site.downloads.mac, site.downloads.windows, site.downloads.linux, site.downloads.deb, site.downloads.rpm],
        installUrl: url + "#telecharger",
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        screenshot: [`${site.url}${base}/screens/editeur-sombre.webp`, `${site.url}${base}/screens/editeur-clair.webp`],
        image: ogImage(lang),
        featureList: featureList(t),
        inLanguage,
        author,
        sameAs: [site.repo],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage,
        mainEntity: t.faq.items.map(([q, a]) => ({
          "@type": "Question",
          name: plain(q),
          acceptedAnswer: { "@type": "Answer", text: plain(a) },
        })),
      },
    ],
  };
}
