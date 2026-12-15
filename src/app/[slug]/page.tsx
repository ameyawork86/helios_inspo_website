import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPages, getPage, getCases, getArticles, topicName, serviceName } from "@/lib/content";
import { PageHero } from "@/components/sections/PageHero";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { CaseCard, ArticleCard, SolBiCard } from "@/components/cards/Cards";
import { Faq } from "@/components/ui/Faq";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem, Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPage(slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.lead,
    alternates: { canonical: `/${p.slug}/` },
    openGraph: { title: `${p.name} | Helios Solutions`, description: p.lead },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPage(slug);
  if (!p) notFound();

  const cases = getCases(p.caseStudies).slice(0, p.showSolBi ? 2 : 3);
  const articles = getArticles(p.articles);
  const isIndustry = p.kind === "industry";
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: p.name,
    description: p.lead,
    provider: { "@type": "Organization", name: "Helios Solutions" },
    areaServed: "Europe",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <PageHero
        crumbs={[{ label: isIndustry ? "Industries" : "Services", href: isIndustry ? "/industries/" : "/services/" }, { label: p.name }]}
        eyebrow={p.name}
        title={p.title}
        lead={p.lead}
        actions={
          <>
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href={p.secondaryCta.href} variant="secondary" size="lg">
              {p.secondaryCta.label}
            </Button>
          </>
        }
      />

      {p.stats && p.stats.length > 0 && (
        <section className="statbar">
          <div className="container statbar__grid">
            {p.stats.map((s) => (
              <div key={s.label} className="statbar__item">
                <Counter value={s.value} className="statbar__value" />
                <span className="statbar__label">{s.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {p.sections.map((s, i) => (
        <SectionRenderer key={`${s.type}-${i}`} section={s} index={i} />
      ))}

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Proof"
            title={isIndustry ? `${p.name} work we have delivered` : "Work we have delivered"}
            link={{ label: "All case studies, filtered", href: isIndustry ? p.secondaryCta.href : `/casestudy/?service=${p.slug}` }}
          />
          <Stagger className="card-grid card-grid--3">
            {cases.map((c) => (
              <StaggerItem key={c.slug}>
                <CaseCard c={c} />
              </StaggerItem>
            ))}
            {p.showSolBi && (
              <StaggerItem>
                <SolBiCard />
              </StaggerItem>
            )}
          </Stagger>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container faq-layout">
          <SectionHead eyebrow="FAQ" title="Questions buyers ask" intro="Plain answers from our engineers. Ask us anything else on a call." />
          <Faq items={p.faqs} />
        </div>
      </section>

      {articles.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead
              eyebrow="Insights"
              title={`From the ${topicName(p.topic)} topic hub`}
              link={{ label: `All ${topicName(p.topic)} articles`, href: `/blog/topic/${p.topic}/` }}
            />
            <Stagger className="card-grid card-grid--3">
              {articles.map((a) => (
                <StaggerItem key={a.slug}>
                  <ArticleCard a={a} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {p.related.length > 0 && (
        <section className="related-strip">
          <Reveal className="container related-strip__inner">
            <span className="related-strip__label">Also explore</span>
            <ul className="chips">
              {p.related.map((r) => (
                <li key={r}>
                  <Link href={`/${r}/`} className="chip chip--link chip--lg">
                    {serviceName(r)} <Icon name="arrowRight" size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      <LeadForm title={isIndustry ? "Tell us about your project" : "Tell us what you are building"} expertLabel={p.expertLabel} service={p.formService} source={p.slug} />
    </>
  );
}
