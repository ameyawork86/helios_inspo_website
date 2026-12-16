import type { Metadata } from "next";
import { pageMetadata, SITE } from "@/lib/seo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { CaseHub, type CaseMeta } from "@/components/sections/CaseHub";
import { CaseCard } from "@/components/cards/Cards";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { sortedCases, featuredCase, industryName, serviceName, allTech, caseIndustries, caseServices } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = pageMetadata(
  {
    title: "Case studies: software and AI projects",
    description:
      "17 Helios Solutions case studies: AI, IoT, data, cloud and e-commerce projects for clients in Europe and the US. Filter by industry, service or technology.",
  },
  "/casestudy/",
);

export default function CaseStudiesPage() {
  const f = featuredCase;
  const rest = sortedCases.filter((c) => c.slug !== f.slug);
  const items: CaseMeta[] = rest.map((c) => ({
    slug: c.slug,
    title: c.title,
    summary: c.summary,
    industry: c.industry,
    industryLabel: industryName(c.industry),
    services: c.services,
    tech: c.tech,
    tag: c.tag,
    client: c.client,
  }));
  const listLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Helios Solutions case studies",
    url: `${SITE.url}/casestudy/`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: sortedCases.length,
      itemListElement: sortedCases.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.headline, url: `${SITE.url}/casestudy/${c.slug}/` })),
    },
  };
  const cards = Object.fromEntries(rest.map((c) => [c.slug, <CaseCard key={c.slug} c={c} />]));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <PageHero
        className="hero--case-studies"
        size="sm"
        crumbs={[{ label: "Case studies" }]}
        eyebrow="Case studies"
        title="Case studies: software and AI work we have delivered"
        lead="Helios Solutions has built custom software since 2006 from its delivery centre in Vadodara, India. Filter these projects by industry, service or technology. Client names and figures appear only with written consent."
      />

      <AnswerBlock
        q="What kinds of software has Helios Solutions built for clients?"
        a="Helios Solutions has built AI and computer-vision systems, IoT platforms for machines and construction sites, Power BI analytics, cloud SaaS migrations, e-commerce platforms and healthcare apps. Its published case studies cover retail and e-commerce (4), healthcare (3), manufacturing (2), transport, insurance, education, construction and HR clients in the Netherlands, Ireland, Germany, Switzerland, France and the United States."
      />

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <Link href={`/casestudy/${f.slug}/`} className="featured-case">
              <span className="featured-case__media">
                <Photo image={f.image} alt="" w={1400} h={900} priority sizes="(max-width: 960px) 100vw, 60vw" />
              </span>
              <span className="featured-case__body">
                <span className="tags">
                  <span className="tag tag--amber">Featured</span>
                  <span className="tag">{industryName(f.industry)}</span>
                  <span className="tag tag--soft">{f.tag}</span>
                </span>
                <span className="featured-case__title">{f.headline}</span>
                <span className="featured-case__intro">{f.intro}</span>
                <span className="featured-case__metrics">
                  {f.metrics.slice(0, 3).map((m) => (
                    <span key={m.label}>
                      <Counter value={m.value} className="featured-case__value" />
                      <em>{m.label}</em>
                    </span>
                  ))}
                </span>
                <span className="case-card__more">
                  Read the story <Icon name="arrowRight" size={16} />
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <Suspense fallback={<div className="card-grid card-grid--3">{Object.values(cards)}</div>}>
            <CaseHub
              items={items}
              cards={cards}
              industries={caseIndustries.map((k) => ({ label: industryName(k), value: k })).sort((a, b) => a.label.localeCompare(b.label))}
              services={caseServices.map((s) => ({ label: serviceName(s), value: s })).sort((a, b) => a.label.localeCompare(b.label))}
              tech={allTech.map((t) => ({ label: t, value: t }))}
            />
          </Suspense>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container library">
          <SectionHead eyebrow="One library for the whole group" title="Every story lives here once" intro="Helios Benelux, Marici and Nordic Helios show these stories as references or localised versions that link back here." />
          <ul className="library__list">
            <li>
              <BrandLogo brand={{ key: "benelux", name: "Helios Benelux" }} height={20} /> Dutch versions with their own URL
            </li>
            <li>
              <BrandLogo brand={{ key: "marici", name: "Marici" }} height={20} /> Reference cards
            </li>
            <li>
              <BrandLogo brand={{ key: "nordic", name: "Nordic Helios" }} height={20} /> Reference cards
            </li>
          </ul>
        </div>
      </section>

      <section className="section band-cta">
        <Reveal className="container band-cta__inner">
          <div>
            <h2 className="h2">Have a similar project?</h2>
            <p className="lead">Tell us what you are building. We will show you the closest work we have done.</p>
          </div>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/connect-with-us/?intent=rfp" variant="secondary" size="lg" icon="file">
              Get a proposal
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
