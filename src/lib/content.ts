// Content access layer. Pages and components read data only through these helpers,
// so the static files can later be replaced by the content hub API.
import { servicesA } from "@/data/services-a";
import { servicesB } from "@/data/services-b";
import { caseStudies } from "@/data/caseStudies";
import { articles } from "@/data/articles";
import { topics } from "@/data/topics";
import { serviceNav, industryNav, industryLabels, authors } from "@/data/registry";
import type { Article, CaseStudy, ServicePage, Topic } from "@/data/types";
import type { SearchItem } from "@/components/layout/SearchDialog";

export const allPages: ServicePage[] = [...servicesA, ...servicesB];
export const services = allPages.filter((p) => p.kind === "service");
export const industries = allPages.filter((p) => p.kind === "industry");

const bySlug = <T extends { slug: string }>(list: T[]) => new Map(list.map((x) => [x.slug, x]));
const pageMap = bySlug(allPages);
const caseMap = bySlug(caseStudies);
const articleMap = bySlug(articles);
const topicMap = bySlug(topics);

export const getPage = (slug: string) => pageMap.get(slug);
export const getCase = (slug: string) => caseMap.get(slug);
export const getArticle = (slug: string) => articleMap.get(slug);
export const getTopic = (slug: string) => topicMap.get(slug);
export const getAuthor = (key: Article["author"]) => authors[key];

export const getCases = (slugs: string[]) => slugs.map(getCase).filter((c): c is CaseStudy => !!c);
export const getArticles = (slugs: string[]) => slugs.map(getArticle).filter((a): a is Article => !!a);

/** Hub order: featured, then flagship stories, then the rest, newest first. */
export const sortedCases = [...caseStudies].sort(
  (a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(!!b.flagship) - Number(!!a.flagship) || b.year - a.year,
);
export const featuredCase = caseStudies.find((c) => c.featured) ?? caseStudies[0];

export const sortedArticles = [...articles].sort((a, b) => b.date.localeCompare(a.date));
export const featuredArticle = articles.find((a) => a.featured) ?? sortedArticles[0];

export const articlesForTopic = (slug: string) =>
  sortedArticles.filter((a) => a.topic === slug || a.extraTopics?.includes(slug));

export const topicName = (slug: string) => topicMap.get(slug)?.name ?? slug;
export const topicCount = (slug: string) => articlesForTopic(slug).length;

export const serviceName = (slug: string) =>
  pageMap.get(slug)?.name ?? serviceNav.find((s) => s.slug === slug)?.name ?? industryNav.find((s) => s.slug === slug)?.name ?? slug;

export const industryName = (key: CaseStudy["industry"]) => industryLabels[key];

export function casesForService(slug: string): CaseStudy[] {
  return sortedCases.filter((c) => c.services.includes(slug));
}

export function relatedCases(c: CaseStudy, n = 3): CaseStudy[] {
  return caseStudies
    .filter((x) => x.slug !== c.slug)
    .map((x) => ({
      x,
      s: (x.industry === c.industry ? 2 : 0) + x.services.filter((s) => c.services.includes(s)).length * 2 + x.tech.filter((t) => c.tech.includes(t)).length,
    }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((r) => r.x);
}

export function relatedArticles(a: Article, n = 3): Article[] {
  return sortedArticles
    .filter((x) => x.slug !== a.slug)
    .map((x) => ({ x, s: (x.topic === a.topic ? 3 : 0) + (x.extraTopics?.includes(a.topic) ? 1 : 0) + (a.extraTopics?.includes(x.topic) ? 1 : 0) }))
    .sort((p, q) => q.s - p.s)
    .slice(0, n)
    .map((r) => r.x);
}

export const allTech = Array.from(new Set(caseStudies.flatMap((c) => c.tech))).sort((a, b) => a.localeCompare(b));
export const caseIndustries = Array.from(new Set(caseStudies.map((c) => c.industry)));
export const caseServices = Array.from(new Set(caseStudies.flatMap((c) => c.services))).filter((s) => pageMap.has(s));

export function topicsWithCounts(): (Topic & { count: number })[] {
  return topics.map((t) => ({ ...t, count: topicCount(t.slug) }));
}

/** Compact index for the header search (titles and short text only). */
export function buildSearchIndex(): SearchItem[] {
  const pages: SearchItem[] = [
    { title: "Home", href: "/", type: "Page" },
    { title: "All services", href: "/services/", type: "Page" },
    { title: "Case studies", href: "/casestudy/", type: "Page" },
    { title: "Insights (blog)", href: "/blog/", type: "Page" },
    { title: "How we build", href: "/how-we-build/", type: "Page", text: "AI-native engineering process delivery" },
    { title: "About us", href: "/about-us/", type: "Page", text: "company story" },
    { title: "Management team", href: "/management-team/", type: "Page", text: "leadership founders" },
    { title: "Helios Group", href: "/helios-group/", type: "Page", text: "brands Marici Nordic Benelux SwissHelios Switzerland SOL BI SolWise" },
    { title: "Careers", href: "/careers/", type: "Page", text: "jobs roles internship" },
    { title: "Partner with us", href: "/partner-with-us/", type: "Page", text: "partnership agency white-label" },
    { title: "Contact us", href: "/connect-with-us/", type: "Page", text: "form email offices" },
    { title: "Request a proposal (RFP)", href: "/connect-with-us/?intent=rfp", type: "Page", text: "rfp quote proposal" },
    { title: "Book a call with an engineer", href: "/connect-with-us/talk-to-experts/", type: "Page", text: "talk to experts booking" },
    { title: "Privacy policy", href: "/privacy-policy/", type: "Page", text: "gdpr data" },
    { title: "Cookie policy", href: "/cookie-policy/", type: "Page" },
  ];
  return [
    ...pages,
    ...services.map((s) => ({ title: s.name, href: `/${s.slug}/`, type: "Service" as const, text: s.menuText })),
    ...industries.map((s) => ({ title: s.name, href: `/${s.slug}/`, type: "Industry" as const, text: s.menuText })),
    ...caseStudies.map((c) => ({ title: c.title, href: `/casestudy/${c.slug}/`, type: "Case study" as const, text: `${industryLabels[c.industry]} ${c.tag} ${c.tech.join(" ")}` })),
    ...topics.map((t) => ({ title: t.name, href: `/blog/topic/${t.slug}/`, type: "Topic" as const })),
    ...articles.map((a) => ({ title: a.title, href: `/blog/${a.slug}/`, type: "Article" as const, text: topicName(a.topic) })),
  ];
}

/** Dev-time integrity check: every cross-reference must resolve. Used by scripts/validate. */
export function validateContent(): string[] {
  const errors: string[] = [];
  for (const p of allPages) {
    for (const c of p.caseStudies) if (!caseMap.has(c)) errors.push(`${p.slug}: unknown case ${c}`);
    for (const a of p.articles) if (!articleMap.has(a)) errors.push(`${p.slug}: unknown article ${a}`);
    if (!topicMap.has(p.topic)) errors.push(`${p.slug}: unknown topic ${p.topic}`);
    for (const r of p.related) if (!pageMap.has(r) && r !== "how-we-build") errors.push(`${p.slug}: unknown related ${r}`);
  }
  for (const c of caseStudies) for (const s of c.services) if (!pageMap.has(s)) errors.push(`case ${c.slug}: unknown service ${s}`);
  for (const a of articles) {
    if (!topicMap.has(a.topic)) errors.push(`article ${a.slug}: unknown topic ${a.topic}`);
    for (const t of a.extraTopics ?? []) if (!topicMap.has(t)) errors.push(`article ${a.slug}: unknown extra topic ${t}`);
  }
  for (const t of topics) {
    for (const r of t.related) if (!topicMap.has(r)) errors.push(`topic ${t.slug}: unknown related ${r}`);
    if (t.service && !pageMap.has(t.service)) errors.push(`topic ${t.slug}: unknown service ${t.service}`);
  }
  return errors;
}
