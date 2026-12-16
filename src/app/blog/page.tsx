import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { BlogExplorer, type ArticleMeta } from "@/components/sections/BlogExplorer";
import { ArticleCard } from "@/components/cards/Cards";
import { Photo } from "@/components/ui/Photo";
import { SectionHead } from "@/components/ui/SectionHead";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { sortedArticles, featuredArticle, topicName, topicsWithCounts, getAuthor } from "@/lib/content";
import { formatDate, monthYear } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  {
    title: "Insights on AI, data and software",
    description:
      "Practical guides on generative AI, data, cloud and software engineering from Helios Solutions engineers, with sources listed for every article we publish.",
  },
  "/blog/",
);

const CHIP_TOPICS = ["generative-ai", "agentic-ai", "ai-machine-learning", "ai-governance", "data-analytics-bi", "cloud-computing", "microsoft-dotnet", "software-architecture"];
const HUB_TOPICS = ["generative-ai", "agentic-ai", "data-analytics-bi", "cloud-computing", "microsoft-dotnet", "outsourcing-dedicated-teams", "mobile-app-development", "ecommerce-development"];

export default function BlogPage() {
  const f = featuredArticle;
  const author = getAuthor(f.author);
  const rest = sortedArticles.filter((a) => a.slug !== f.slug);
  const topics = topicsWithCounts();
  const items: ArticleMeta[] = rest.map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    topic: a.topic,
    topics: [a.topic, ...(a.extraTopics ?? [])],
    topicName: topicName(a.topic),
  }));
  const cards = Object.fromEntries(rest.map((a) => [a.slug, <ArticleCard key={a.slug} a={a} />]));
  const byMonth = sortedArticles.reduce<Record<string, typeof sortedArticles>>((acc, a) => {
    (acc[monthYear(a.date)] ??= []).push(a);
    return acc;
  }, {});

  return (
    <>
      <PageHero
        className="hero--insights"
        size="sm"
        crumbs={[{ label: "Insights" }]}
        eyebrow="Insights"
        title="Insights on AI, data and software engineering"
        lead="Practical guides and opinions from Helios Solutions engineers on generative AI, data, cloud and software delivery. Every article lists its sources."
      >
        <Reveal delay={0.5} className="hero__chips">
          {CHIP_TOPICS.map((t) => (
            <Link key={t} href={`/blog/topic/${t}/`} className="chip chip--link">
              {topics.find((x) => x.slug === t)?.short}
            </Link>
          ))}
          <Link href="/blog/topic/" className="chip chip--link">
            All 21 topics <Icon name="arrowRight" size={14} />
          </Link>
        </Reveal>
      </PageHero>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <Link href={`/blog/${f.slug}/`} className="featured-post">
              <span className="featured-post__media">
                <Photo image={f.image} alt="" w={1200} h={800} priority />
              </span>
              <span className="featured-post__body">
                <span className="article-card__topic">Featured · {topicName(f.topic)}</span>
                <span className="featured-post__title">{f.title}</span>
                <span className="featured-post__excerpt">{f.excerpt}</span>
                <span className="article-card__meta">
                  {author.name} · <time dateTime={f.date}>{formatDate(f.date)}</time> · {f.readMins} min read
                </span>
                <span className="case-card__more">
                  Read article <Icon name="arrowRight" size={16} />
                </span>
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <SectionHead eyebrow="Latest" title="Latest articles" />
          <BlogExplorer items={items} cards={cards} topics={CHIP_TOPICS.map((t) => ({ slug: t, short: topics.find((x) => x.slug === t)?.short ?? t }))} />
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Topic hubs" title="Browse by topic" link={{ label: "See all 21 topic hubs", href: "/blog/topic/" }} />
          <Stagger className="topic-grid">
            {HUB_TOPICS.map((slug) => {
              const t = topics.find((x) => x.slug === slug)!;
              return (
                <StaggerItem key={slug}>
                  <Link href={`/blog/topic/${slug}/`} className="topic-card">
                    <span className="topic-card__name">{t.name}</span>
                    <span className="topic-card__count">
                      {t.count} {t.count === 1 ? "article" : "articles"}
                    </span>
                    <span className="topic-card__go">
                      Open hub <Icon name="arrowRight" size={14} />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container archive">
          <SectionHead eyebrow="Archive" title="Every article, by month" />
          <div className="archive__list">
            {Object.entries(byMonth).map(([month, list]) => (
              <Reveal key={month} className="archive__month">
                <h3 className="archive__label">{month}</h3>
                <ul>
                  {list.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/blog/${a.slug}/`} className="archive__item">
                        <span className="archive__topic">{topicName(a.topic)}</span>
                        <span className="archive__title">{a.title}</span>
                        <span className="archive__meta">
                          {formatDate(a.date)} · {a.readMins} min
                        </span>
                        <Icon name="arrowRight" size={16} className="archive__go" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBand />
    </>
  );
}
