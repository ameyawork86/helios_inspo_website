import { LocalizedContact } from "@/components/i18n/LocalizedContact";
import { localePages } from "@/data/locales";
import { localeContactMetadata } from "@/lib/i18n-metadata";

export const metadata = localeContactMetadata("da");

export default function Page() {
  return <LocalizedContact page={localePages.da} />;
}
