import { LocalizedHome } from "@/components/i18n/LocalizedHome";
import { localePages } from "@/data/locales";
import { localeHomeMetadata } from "@/lib/i18n-metadata";

export const metadata = localeHomeMetadata("fr");

export default function Page() {
  return <LocalizedHome page={localePages.fr} />;
}
