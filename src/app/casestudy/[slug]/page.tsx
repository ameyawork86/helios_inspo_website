import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";
import { getCase, relatedCases, industryName, serviceName } from "@/lib/content";
import { HeroBackdrop } from "@/components/sections/HeroBackdrop";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";
import { Counter } from "@/components/motion/Counter";
import { SplitWords, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/ui/SectionHead";
import { CaseCard } from "@/components/cards/Cards";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LeadForm } from "@/components/forms/LeadForm";
import { PrintButton } from "@/components/ui/PrintButton";
import { SITE, ORG_ID, WEBSITE_ID, pageMetadata } from "@/lib/seo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import Link from "next/link";

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) return {};
  return pageMetadata(c.seo, `/casestudy/${c.slug}/`, { type: "article" });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const similar = relatedCases(c);
  const url = `${SITE.url}/casestudy/${c.slug}/`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: c.headline,
    alternativeHeadline: c.title,
    description: c.seo.description,
    abstract: c.answer.a,
    articleSection: "Case study",
    genre: "Case study",
    temporalCoverage: String(c.year),
    keywords: [industryName(c.industry), c.tag, ...c.tech].join(", "),
    about: [
      { "@type": "Thing", name: industryName(c.industry) },
      ...c.services.map((sv) => ({ "@type": "Service", name: serviceName(sv), url: `${SITE.url}/${sv}/` })),
    ],
    mentions: c.tech.map((t) => ({ "@type": "Thing", name: t })),
    locationCreated: { "@type": "Place", name: "Vadodara, India" },
    spatialCoverage: { "@type": "Place", name: c.region },
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    mainEntityOfPage: url,
    inLanguage: "en-GB",
  };

  const blocks = [
    { id: "challenge", title: "The challenge", data: c.challenge },
    { id: "solution", title: "What Helios Solutions built", data: c.solution },
    { id: "results", title: "The results", data: c.results },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="hero hero--page hero--story">
        <HeroBackdrop variant="compact" />
        <div className="container hero__inner">
          <Breadcrumbs items={[{ label: "Case studies", href: "/casestudy/" }, { label: c.title }]} />
          <Reveal y={10}>
            <div className="tags">
              <Link href={`/casestudy/?industry=${c.industry}`} className="tag tag--soft">
                {industryName(c.industry)}
              </Link>
              {c.services.map((s) => (
                <Link key={s} href={`/${s}/`} className="tag tag--soft">
                  {serviceName(s)}
                </Link>
              ))}
            </div>
          </Reveal>
          <SplitWords text={c.headline} className="h1 hero__title story__title" />
          <Reveal delay={0.35}>
            <p className="lead hero__lead">{c.intro}</p>
          </Reveal>
        </div>
      </section>

      <div className="story__cover container">
        <Reveal className="story__cover-img">
          <Photo image={c.image} alt={`${c.title}: project illustration`} w={1600} h={760} priority sizes="100vw" />
        </Reveal>
      </div>

      <AnswerBlock
        q={c.answer.q}
        a={c.answer.a}
        facts={[
          { label: "Client", value: c.client },
          { label: "Region", value: c.region },
          { label: "Project year", value: String(c.year) },
          { label: "Main technology", value: c.tech.slice(0, 3).join(", ") },
        ]}
      />

      <section className="section section--tight">
        <div className="container story__grid">
          <aside className="glance" aria-label="At a glance">
            <p className="glance__title">At a glance</p>
            <dl>
              <div>
                <dt>Client</dt>
                <dd>{c.client}</dd>
              </div>
              <div>
                <dt>Region</dt>
                <dd>{c.region}</dd>
              </div>
              <div>
                <dt>Industry</dt>
                <dd>{industryName(c.industry)}</dd>
              </div>
              <div>
                <dt>Services</dt>
                <dd>{c.services.map(serviceName).join(", ")}</dd>
              </div>
              <div>
                <dt>Technology</dt>
                <dd>
                  <ul className="chips">
                    {c.tech.map((t) => (
                      <li key={t} className="chip chip--tech">
                        {t}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              {c.duration && (
                <div>
                  <dt>Duration</dt>
                  <dd>{c.duration}</dd>
                </div>
              )}
            </dl>
            <div className="glance__actions">
              <PrintButton />
              <p className="small muted">No form needed.</p>
            </div>
          </aside>

          <div className="story__body">
            <Stagger className="metrics">
              {c.metrics.map((m) => (
                <StaggerItem key={m.label} className="metric">
                  <Counter value={m.value} className="metric__value" />
                  <span className="metric__label">{m.label}</span>
                </StaggerItem>
              ))}
            </Stagger>

            {blocks.map((b, i) => (
              <Reveal key={b.id} className="story__block" as="section">
                <span className="story__num">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="h2" id={b.id}>
                  {b.title}
                </h2>
                <p className="story__text">{b.data.text}</p>
                <ul className="story__points">
                  {b.data.points.map((p) => (
                    <li key={p}>
                      <Icon name="check" size={16} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}

            <Reveal className="story__ctas">
              <div className="mini-cta">
                <p className="h4">Want results like these?</p>
                <p className="muted">{c.expertLabel} about your project.</p>
                <Button href="/connect-with-us/talk-to-experts/" icon="calendar">
                  Book a call
                </Button>
              </div>
              <a href="https://solbi.ai" target="_blank" rel="noopener noreferrer" className="mini-cta mini-cta--solbi">
                <BrandLogo brand={{ key: "solbi", name: "SOL BI" }} height={20} onDark />
                <span className="feature-mini__kicker">Helios Group product</span>
                <span className="h4">Ask your data in plain language</span>
                <span>SOL BI answers business questions without new dashboards.</span>
                <span className="mini-cta__link">
                  Visit solbi.ai <Icon name="arrowUpRight" size={14} />
                </span>
              </a>
            </Reveal>
            <p className="story__syndication small muted">
              Also shown on Helios Benelux (Dutch version) and Nordic Helios (reference).
            </p>
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Similar stories" title="More work like this" link={{ label: "Browse all Helios Solutions case studies", href: "/casestudy/" }} />
          <Stagger className="card-grid card-grid--3">
            {similar.map((s) => (
              <StaggerItem key={s.slug}>
                <CaseCard c={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <LeadForm title="Have a similar project?" expertLabel={c.expertLabel} service={serviceName(c.services[0] ?? "")} source="case-study" />
    </>
  );
}
