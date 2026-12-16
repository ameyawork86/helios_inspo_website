import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { topics } from "@/data/topics";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArticleCard, CaseCard } from "@/components/cards/Cards";
import { LoadMore } from "@/components/sections/ArticleTools";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { pageMetadata } from "@/lib/seo";
import { getTopic, articlesForTopic, getPage, casesForService, topicName, topicCount } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return topics.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) return {};
  return pageMetadata(t.seo, `/blog/topic/${t.slug}/`);
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const t = getTopic(topic);
  if (!t) notFound();
  const list = articlesForTopic(t.slug);
  const guides = list.filter((a) => a.guide).slice(0, 3);
  const keyGuides = guides.length ? guides : list.slice(0, Math.min(2, list.length));
  const rest = list.filter((a) => !keyGuides.includes(a));
  const service = t.service ? getPage(t.service) : undefined;
  const proof = t.service ? casesForService(t.service)[0] : undefined;

  return (
    <>
      <PageHero
        className="hero--insights"
        size="sm"
        crumbs={[{ label: "Insights", href: "/blog/" }, { label: "Topics", href: "/blog/topic/" }, { label: t.name }]}
        eyebrow={`Topic hub · ${list.length} ${list.length === 1 ? "article" : "articles"}`}
        title={t.name}
      />

      <section className="section section--tight">
        <div className="container topic-intro">
          <Reveal>
            <p className="topic-intro__text">{t.intro}</p>
          </Reveal>
          {service && (
            <Reveal delay={0.1}>
              <Link href={`/${service.slug}/`} className="service-card">
                <span className="eyebrow">Our service</span>
                <span className="h4">{service.name}</span>
                <span className="muted">{service.menuText}</span>
                <span className="case-card__more">
                  Explore {service.name.toLowerCase()} services <Icon name="arrowRight" size={16} />
                </span>
              </Link>
            </Reveal>
          )}
        </div>
      </section>

      {keyGuides.length > 0 && (
        <section className="section section--flush-top">
          <div className="container">
            <SectionHead eyebrow="Start here" title="Key guides" />
            <Stagger className={keyGuides.length > 1 ? "card-grid card-grid--2" : "card-grid"}>
              {keyGuides.map((a) => (
                <StaggerItem key={a.slug}>
                  <ArticleCard a={a} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="section section--flush-top">
          <div className="container">
            <SectionHead eyebrow="More" title={`All ${t.short} articles`} />
            <LoadMore nodes={rest.map((a) => <ArticleCard key={a.slug} a={a} />)} />
          </div>
        </section>
      )}

      <section className="section section--mist">
        <div className="container topic-foot">
          <div>
            <SectionHead eyebrow="Related topics" title="Keep reading" />
            <ul className="chips">
              {t.related.map((r) => (
                <li key={r}>
                  <Link href={`/blog/topic/${r}/`} className="chip chip--lg chip--link">
                    {topicName(r)} <span className="muted">{topicCount(r)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <Button href="/connect-with-us/talk-to-experts/" icon="calendar">
                Talk to an engineer
              </Button>
            </div>
          </div>
          {proof && (
            <div>
              <p className="eyebrow">From our work</p>
              <CaseCard c={proof} />
            </div>
          )}
        </div>
      </section>

      <NewsletterBand title={`Get new ${t.short} articles by email`} />
    </>
  );
}
