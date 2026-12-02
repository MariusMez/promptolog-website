import type { MetadataRoute } from "next";
import { site, base } from "@/lib/site";
import { LOCALES, HTML_LANG } from "@/lib/i18n";

export const dynamic = "force-static";

const page = (path: string) => `${site.url}${base}${path}`;

/** One entry per language, each listing all the others (hreflang), plus x-default on the language chooser. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [HTML_LANG[l] ?? l, page(`/${l}/`)])),
    "x-default": page("/"),
  };
  const lastModified = new Date();
  return LOCALES.map((l) => ({
    url: page(`/${l}/`),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: l === "en" || l === "fr" ? 1 : 0.8,
    alternates: { languages },
    images: [page(`/og/${l}.jpg`)],
  }));
}
