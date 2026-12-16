// Content model for heliossolutions.co. Kept CMS-shaped so the data files can later
// be swapped for the content hub without touching components.
import type { ImageKey } from "./images";

export type Link = { label: string; href: string };

/* ------------------------------------------------------------------ */
/* Services and industries (shared template: src/app/[slug])          */
/* ------------------------------------------------------------------ */

export type ServiceGroup = "ai-data" | "build" | "consulting" | "technology";

export type OfferItem = { title: string; text: string; link?: Link };

export type Section =
  /** Grid of 4-6 offers ("What we build", "AI services"). Rendered as hover cards. */
  | { type: "offers"; eyebrow: string; title: string; intro?: string; items: OfferItem[] }
  /** Segment columns with bullet points (industries: payers, providers ...; roles). */
  | { type: "segments"; eyebrow: string; title: string; intro?: string; items: { title: string; points: string[]; link?: Link }[] }
  /** Navy highlight band: a claim on the left, a check list on the right. */
  | { type: "checklist"; eyebrow: string; title: string; text: string; points: string[]; link?: Link }
  /** Numbered process, rendered as the scroll-driven stepper. 3-6 steps. */
  | { type: "process"; eyebrow: string; title: string; intro?: string; steps: { title: string; text: string }[] }
  /** Technology groups rendered as chip rows. */
  | { type: "tech"; eyebrow: string; title: string; groups: { label: string; items: string[] }[] }
  /** "Results you can expect" style list. value is optional (e.g. "2 wks"). */
  | { type: "results"; eyebrow: string; title: string; intro?: string; items: { value?: string; title: string; text: string }[] }
  /** Engagement / delivery models as large comparison cards. */
  | { type: "models"; eyebrow: string; title: string; intro?: string; items: { title: string; text: string; bestFor?: string }[] }
  /** From -> to table (legacy modernisation "typical moves"). */
  | { type: "table"; eyebrow: string; title: string; intro?: string; columns: string[]; rows: string[][] };

export type Faq = { q: string; a: string };

/**
 * Search metadata for one page (SEO). title is the <title> before the " | Helios Solutions"
 * suffix: keep title + suffix at 60 characters or fewer (title itself 41 or fewer). If the
 * full title needs the brand elsewhere, set absolute: true and title is used as written.
 * description is the meta description: 140-160 characters, names Helios Solutions.
 */
export type Seo = { title: string; description: string; absolute?: boolean };

/**
 * Direct answer block (AEO/GEO): a question H2 and a self-contained 40-60 word answer
 * that names Helios Solutions and states checkable facts. Rendered high on the page.
 */
export type Answer = { q: string; a: string };

export type ServicePage = {
  slug: string; // URL segment, e.g. "generative-ai"
  kind: "service" | "industry";
  /** Short name used in menus, chips and breadcrumbs. */
  name: string;
  /** One-line menu description, e.g. "LLM apps, RAG, AI agents". */
  menuText: string;
  group: ServiceGroup | "industry";
  isNew?: boolean;
  seo: Seo;
  /** Question H2 + 40-60 word answer shown under the hero. */
  answer: Answer;
  /** Hero */
  title: string; // H1, sentence case
  lead: string; // 1-2 sentences
  heroImage: ImageKey;
  secondaryCta: Link; // e.g. { label: "See AI case studies", href: "/casestudy/?service=generative-ai" }
  expertLabel: string; // e.g. "Talk to an AI engineer"
  /** Optional stat strip under the hero (2-4 items). */
  stats?: { value: string; label: string }[];
  sections: Section[];
  /** Case-study slugs from caseStudies.ts (exactly 3 preferred). */
  caseStudies: string[];
  /** Show the SOL BI product card as a 3rd proof card. */
  showSolBi?: boolean;
  faqs: Faq[]; // 3-5, answers 40-60 words
  /** Topic hub slug from topics.ts for the insights row. */
  topic: string;
  /** Article slugs from articles.ts (3). */
  articles: string[];
  /** Pre-selected value of the "Service" field in the contact form. */
  formService: string;
  /** Slugs of related services/industries for the "Also explore" chips. */
  related: string[];
};

/* ------------------------------------------------------------------ */
/* Case studies                                                       */
/* ------------------------------------------------------------------ */

export type IndustryKey =
  | "healthcare"
  | "manufacturing"
  | "retail"
  | "transport-logistics"
  | "fintech"
  | "automotive"
  | "education"
  | "engineering-construction"
  | "insurance"
  | "hr-staffing"
  | "internet-services"
  | "professional-services";

export type CaseStudy = {
  slug: string;
  /** Short card title (outcome-led), e.g. "IoT and AI software for CNC machines". */
  title: string;
  /** Long H1 for the story page. */
  headline: string;
  seo: Seo;
  /** Question H2 + 40-60 word answer: who built what, for whom, with which result. */
  answer: Answer;
  /** One-line card summary. */
  summary: string;
  /** 2-3 sentence intro under the H1. */
  intro: string;
  industry: IndustryKey;
  /** Short capability tag shown next to the industry, e.g. "IoT & AI". */
  tag: string;
  services: string[]; // service slugs
  tech: string[];
  image: ImageKey;
  client: string; // anonymised descriptor, e.g. "US window and door machine maker"
  region: string;
  duration?: string;
  year: number;
  featured?: boolean; // the single hub hero story
  flagship?: boolean; // sorted first in the hub
  metrics: { value: string; label: string }[]; // 2-4
  challenge: { text: string; points: string[] };
  solution: { text: string; points: string[] };
  results: { text: string; points: string[] };
  /** Label for the CTA box, e.g. "Talk to a data engineer". */
  expertLabel: string;
};

/* ------------------------------------------------------------------ */
/* Insights                                                            */
/* ------------------------------------------------------------------ */

export type Topic = {
  slug: string;
  name: string;
  short: string; // chip label
  intro: string; // 80-120 words
  seo: Seo;
  service?: string; // related service slug
  related: string[]; // topic slugs
};

export type AuthorKey = "ai-practice" | "data-practice" | "engineering" | "cloud-practice" | "delivery" | "editorial";

export type Article = {
  slug: string;
  title: string;
  topic: string; // topic slug
  extraTopics?: string[];
  date: string; // ISO yyyy-mm-dd
  /** Last substantive update, ISO yyyy-mm-dd. Shown as "Updated" and used as dateModified. */
  updated?: string;
  seo: Seo;
  readMins: number;
  excerpt: string; // 1-2 sentences
  image: ImageKey;
  author: AuthorKey;
  featured?: boolean;
  guide?: boolean; // shown in "Key guides" on topic hubs
  takeaways: string[]; // 3
  sections: { id: string; heading: string; paragraphs: string[]; callout?: string }[];
  sources: { title: string; publisher: string; year: string }[];
};
