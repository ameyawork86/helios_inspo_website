// SEO, AEO and GEO helpers: one Organization entity with a shared @id, page metadata built
// from the CMS-shaped `seo` fields, and the default share image. Facts here follow the
// company fact sheet (README "Items to verify before launch").
import type { Metadata } from "next";
import type { Seo } from "@/data/types";
import { offices } from "@/data/company";
import { brands } from "@/data/registry";
import { SITE } from "./utils";

export { SITE };

/** One entity for the whole site, blog included. Every schema block points here. */
export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** Default share image (1200 x 630), used when a page has no image of its own. */
export const OG_IMAGE = { url: "/og/helios-solutions.png", width: 1200, height: 630, alt: "Helios Solutions: software, data and AI engineering since 2006" };

/** Official profiles, as linked from the current heliossolutions.co. */
export const SAME_AS = [
  "https://www.linkedin.com/company/helios-solutions/",
  "https://www.facebook.com/pages/Helios-Solutions/154959631210409",
  "https://twitter.com/Helios_Solution",
];

/** Where client teams sit. Countries served (12) are to be confirmed, so only these are listed. */
export const AREA_SERVED = [
  { "@type": "Place", name: "Europe" },
  { "@type": "Country", name: "Switzerland" },
  { "@type": "Country", name: "Sweden" },
  { "@type": "Country", name: "Netherlands" },
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "United States" },
];

/** Full <title> length check helper: the layout template adds " | Helios Solutions". */
export const TITLE_SUFFIX = " | Helios Solutions";

/**
 * Page metadata from a `seo` field: title (templated unless absolute), meta description,
 * canonical, Open Graph and Twitter cards with an image.
 */
export function pageMetadata(seo: Seo, path: string, opts: { image?: string; type?: "website" | "article"; noindex?: boolean } = {}): Metadata {
  const fullTitle = seo.absolute ? seo.title : `${seo.title}${TITLE_SUFFIX}`;
  const images = opts.image ? [{ url: opts.image, width: 1200, height: 630, alt: seo.title }] : [OG_IMAGE];
  return {
    title: seo.absolute ? { absolute: seo.title } : seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description: seo.description, url: path, type: opts.type ?? "website", images },
    twitter: { card: "summary_large_image", title: fullTitle, description: seo.description, images: images.map((i) => i.url) },
    ...(opts.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

const india = offices.find((o) => o.country === "India");

/** Organization (GEO T1): name, founding facts, address, contact points, profiles, group brands. */
export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  logo: { "@type": "ImageObject", url: `${SITE.url}/brand/helios-solutions-logo.png`, width: 1176, height: 200 },
  image: `${SITE.url}${OG_IMAGE.url}`,
  description:
    "Helios Solutions is a software development company founded in 2006 in Vadodara, India. Its 200+ people build custom software, data platforms and AI for businesses in Europe and North America, with client teams in Switzerland, Sweden and the Netherlands.",
  slogan: SITE.tagline,
  foundingDate: "2006",
  founder: { "@type": "Person", name: "Jigar Shah" },
  foundingLocation: { "@type": "Place", name: "Vadodara, Gujarat, India" },
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 200 },
  address: {
    "@type": "PostalAddress",
    streetAddress: "802 Iscon Atria 2, Gotri Road",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    postalCode: "390021",
    addressCountry: "IN",
  },
  contactPoint: offices
    .filter((o) => o.phones.length > 0)
    .map((o) => ({
      "@type": "ContactPoint",
      contactType: o.country === "India" ? "customer service" : "sales",
      telephone: o.phones[0],
      ...(o.email ? { email: o.email } : {}),
      areaServed: o.country,
      availableLanguage: ["English"],
    })),
  areaServed: AREA_SERVED,
  knowsAbout: [
    "Generative AI",
    "AI agents",
    "Machine learning",
    "Data platforms and Power BI",
    "Internet of Things",
    "Cloud migration",
    "Legacy modernisation",
    "Web and mobile application development",
    "E-commerce platforms",
    "Microsoft Azure and .NET",
    "Python",
    "Quality assurance",
  ],
  sameAs: SAME_AS,
  parentOrganization: { "@type": "Organization", name: "Helios Group", url: `${SITE.url}/helios-group/` },
  subOrganization: brands
    .filter((b) => b.key !== "solbi" && b.key !== "solwise")
    .map((b) => ({ "@type": "Organization", name: b.name, url: b.url, description: b.text })),
  owns: brands
    .filter((b) => b.key === "solbi" || b.key === "solwise")
    .map((b) => ({ "@type": "Product", name: b.name, url: b.url, description: b.text })),
  ...(india ? { location: { "@type": "Place", name: "Helios Solutions delivery centre, Vadodara" } } : {}),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE.name,
  url: SITE.url,
  inLanguage: "en-GB",
  publisher: { "@id": ORG_ID },
};
