import type { Metadata } from "next";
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
import { sortedCases, featuredCase, industryName, serviceName, allTech, caseIndustries, caseServices } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case studies",
  description: "Real projects with real outcomes. Filter Helios Solutions case studies by industry, service or technology.",
  alternates: { canonical: "/casestudy/" },
};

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
  const cards = Object.fromEntries(rest.map((c) => [c.slug, <CaseCard key={c.slug} c={c} />]));

  return (
    <>
      <PageHero
        size="sm"
        crumbs={[{ label: "Case studies" }]}
        eyebrow="Case studies"
        title="Work we have delivered"
        lead="Real projects with real outcomes. Filter by industry, service or technology. Client names and figures appear only with written consent."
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
          <SectionHead eyebrow="One library, five brands" title="Every story lives here once" intro="Helios Benelux, Marici and Nordic Helios show these stories as references or localised versions that link back here." />
          <ul className="library__list">
            <li>
              <strong>Helios Benelux</strong> Dutch versions with their own URL
            </li>
            <li>
              <strong>Marici</strong> Reference cards
            </li>
            <li>
              <strong>Nordic Helios</strong> Reference cards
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
