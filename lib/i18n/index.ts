import { fr, type Dict } from "./fr";
import { en } from "./en";
import { es } from "./es";
import { de } from "./de";
import { it } from "./it";
import { pt } from "./pt";
import { ja } from "./ja";
import { zh } from "./zh";
import { ko } from "./ko";
import { ru } from "./ru";
import { pl } from "./pl";
import { nl } from "./nl";
import { tr } from "./tr";
import { hi } from "./hi";
import { ar } from "./ar";

export const LOCALES = ["fr", "en", "es", "de", "it", "pt", "nl", "pl", "tr", "ru", "ar", "hi", "zh", "ja", "ko"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "fr";

export const LOCALE_NAMES: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  es: "Español",
  de: "Deutsch",
  it: "Italiano",
  pt: "Português",
  nl: "Nederlands",
  pl: "Polski",
  tr: "Türkçe",
  ru: "Русский",
  ar: "العربية",
  hi: "हिन्दी",
  zh: "简体中文",
  ja: "日本語",
  ko: "한국어",
};

/** The value of the lang attribute, when it differs from the code in the address. */
export const HTML_LANG: Partial<Record<Locale, string>> = { zh: "zh-Hans" };

export const RTL: readonly Locale[] = ["ar"];

const DICTS: Record<Locale, Dict> = { fr, en, es, de, it, pt, ja, zh, ko, ru, pl, nl, tr, hi, ar };

export function isLocale(x: string): x is Locale {
  return (LOCALES as readonly string[]).includes(x);
}

export function getDict(locale: Locale): Dict {
  return DICTS[locale];
}

export type { Dict };
