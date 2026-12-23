import type { MetadataRoute } from "next";
import { allPages } from "@/lib/content";
import { caseStudies } from "@/data/caseStudies";
import { articles } from "@/data/articles";
import { topics } from "@/data/topics";
import { SITE } from "@/lib/utils";
import { contactAlternates, homeAlternates, localeCodes, localePages } from "@/data/locales";

export const dynamic = "force-static";

const STATIC = [
  "/", "/services/", "/industries/", "/how-we-build/", "/casestudy/", "/blog/", "/blog/topic/", "/about-us/", "/management-team/", "/helios-group/",
  "/careers/", "/partner-with-us/", "/connect-with-us/", "/connect-with-us/talk-to-experts/", "/privacy-policy/", "/cookie-policy/", "/terms-of-use/",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => `${SITE.url}${p}`;
  const langs = (map: Record<string, string>) => Object.fromEntries(Object.entries(map).map(([k, v]) => [k, u(v)]));
  return [
    ...STATIC.map((p) => ({
      url: u(p),
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
      ...(p === "/" ? { alternates: { languages: langs(homeAlternates) } } : p === "/connect-with-us/" ? { alternates: { languages: langs(contactAlternates) } } : {}),
    })),
    ...localeCodes.flatMap((c) => [
      { url: u(`/${c}/`), changeFrequency: "monthly" as const, priority: 0.8, alternates: { languages: langs(homeAlternates) } },
      { url: u(localePages[c].contactPath), changeFrequency: "monthly" as const, priority: 0.6, alternates: { languages: langs(contactAlternates) } },
    ]),
    ...allPages.map((p) => ({ url: u(`/${p.slug}/`), changeFrequency: "monthly" as const, priority: 0.9 })),
    ...caseStudies.map((c) => ({ url: u(`/casestudy/${c.slug}/`), changeFrequency: "yearly" as const, priority: 0.6 })),
    ...topics.map((t) => ({ url: u(`/blog/topic/${t.slug}/`), changeFrequency: "weekly" as const, priority: 0.6 })),
    ...articles.map((a) => ({ url: u(`/blog/${a.slug}/`), lastModified: a.updated ?? a.date, changeFrequency: "yearly" as const, priority: 0.5 })),
  ];
}
