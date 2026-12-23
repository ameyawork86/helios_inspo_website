import type { Metadata } from "next";
import { contactAlternates, homeAlternates, localePages, type LocaleCode } from "@/data/locales";
import { pageMetadata } from "./seo";

const ogLocale: Record<LocaleCode, string> = { nl: "nl_NL", fr: "fr_BE", de: "de_DE", fi: "fi_FI", sv: "sv_SE", nb: "nb_NO", da: "da_DK" };

/** Metadata for a language homepage: absolute title, canonical and hreflang links to every version. */
export function localeHomeMetadata(code: LocaleCode): Metadata {
  const p = localePages[code];
  const base = pageMetadata({ ...p.seo, absolute: true }, `/${code}/`);
  return { ...base, alternates: { canonical: `/${code}/`, languages: homeAlternates }, openGraph: { ...base.openGraph, locale: ogLocale[code] } };
}

/** Metadata for a language contact page. */
export function localeContactMetadata(code: LocaleCode): Metadata {
  const p = localePages[code];
  const base = pageMetadata({ ...p.contact.seo, absolute: true }, p.contactPath);
  return { ...base, alternates: { canonical: p.contactPath, languages: contactAlternates }, openGraph: { ...base.openGraph, locale: ogLocale[code] } };
}
