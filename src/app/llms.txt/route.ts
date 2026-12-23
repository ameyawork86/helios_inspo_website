// /llms.txt: a plain-text summary of Helios Solutions for AI tools (audit T16). Built from the
// same data as the pages, so facts and links never drift from the site.
import { services, industries, sortedCases, sortedArticles } from "@/lib/content";
import { topics } from "@/data/topics";
import { brands } from "@/data/registry";
import { SITE } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    "# Helios Solutions",
    "",
    "> Helios Solutions is a software development company founded in 2006 by Jigar Shah in Vadodara, Gujarat, India. Its 200+ people design, build and run custom software, data platforms, IoT and generative AI for businesses in Europe and North America, with client teams in Switzerland, Sweden and the Netherlands. It leads the Helios Group.",
    "",
    "Key facts:",
    "- Legal name used on the web: Helios Solutions (heliossolutions.co)",
    "- Founded: 2006, Vadodara, India; founder: Jigar Shah",
    "- People: 200+ across the Helios Group",
    "- Delivery centre: 802 Iscon Atria 2, Gotri Road, Vadodara 390021, Gujarat, India",
    "- European clients since 2008 (18 years in Europe, 20 years in software)",
    "- Group companies: Helios Benelux (Nieuwegein, Netherlands), Nordic Helios (Tampere, Finland), Swiss Helios (Épalinges, Switzerland), Marici Technology Solutions (Seattle, United States)",
    "- Also in the group: RaDelta (accelerator and investment arm) and SOL BI (generative AI for business intelligence)",
    "- Countries served: Netherlands, Belgium, Luxembourg, Germany, Switzerland, United Kingdom, Sweden, Norway, Denmark, Finland, United States, Canada",
    "- AI services: AI audits and readiness assessments, AI strategy, AI integration, AI in existing software, custom AI solutions, AI agents",
    "- Languages: English site; homepage also in Dutch (/nl/), French (/fr/), German (/de/), Finnish (/fi/), Swedish (/sv/), Norwegian (/nb/) and Danish (/da/)",
    `- Contact: ${SITE.email}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.name}](${u(`/${s.slug}/`)}): ${s.seo.description}`),
    "",
    "## Industries",
    ...industries.map((s) => `- [${s.name}](${u(`/${s.slug}/`)}): ${s.seo.description}`),
    "",
    "## Case studies",
    ...sortedCases.map((c) => `- [${c.headline}](${u(`/casestudy/${c.slug}/`)}): ${c.summary}`),
    "",
    "## Helios Group",
    ...brands.map((b) => `- [${b.name}](${b.url}): ${b.role}. ${b.text}`),
    "",
    "## Company",
    `- [About Helios Solutions](${u("/about-us/")})`,
    `- [Management team](${u("/management-team/")})`,
    `- [Helios Group](${u("/helios-group/")})`,
    `- [How we build](${u("/how-we-build/")})`,
    `- [Careers](${u("/careers/")})`,
    `- [Contact](${u("/connect-with-us/")})`,
    "",
    "## Insights",
    ...topics.map((t) => `- [${t.name}](${u(`/blog/topic/${t.slug}/`)})`),
    "",
    "## Optional",
    ...sortedArticles.map((a) => `- [${a.title}](${u(`/blog/${a.slug}/`)}): ${a.seo.description}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
