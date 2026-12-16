import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { articles } from "@/data/articles";
import { getArticle, getAuthor, relatedArticles, topicName, getTopic, getPage } from "@/lib/content";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";
import { Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { ReadingProgress, Share, Toc } from "@/components/sections/ArticleTools";
import { SectionHead } from "@/components/ui/SectionHead";
import { ArticleCard } from "@/components/cards/Cards";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { formatDate } from "@/lib/utils";
import { SITE, ORG_ID, WEBSITE_ID, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  const base = pageMetadata(a.seo, `/blog/${a.slug}/`, { type: "article" });
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: a.date, modifiedTime: a.updated ?? a.date, section: topicName(a.topic) },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const author = getAuthor(a.author);
  const topic = getTopic(a.topic);
  const service = topic?.service ? getPage(topic.service) : undefined;
  const related = relatedArticles(a);
  const path = `/blog/${a.slug}/`;
  const ld = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${SITE.url}${path}#article`,
    headline: a.title,
    description: a.seo.description,
    abstract: a.takeaways.join(" "),
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    articleSection: topicName(a.topic),
    wordCount: a.sections.reduce((n, s) => n + s.paragraphs.join(" ").split(/\s+/).length, 0),
    inLanguage: "en-GB",
    // Bylines are practice teams until named authors are confirmed (README).
    author: { "@type": "Organization", name: author.name, description: author.bio, parentOrganization: { "@id": ORG_ID } },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    citation: a.sources.map((src) => ({ "@type": "CreativeWork", name: src.title, publisher: src.publisher, datePublished: src.year })),
    ...(service ? { about: { "@type": "Service", name: service.name, url: `${SITE.url}/${service.slug}/` } } : {}),
    mainEntityOfPage: `${SITE.url}${path}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ReadingProgress />
      <section className="hero hero--page hero--story hero--article">
        <div className="container hero__inner article-hero">
          <Breadcrumbs items={[{ label: "Insights", href: "/blog/" }, { label: topicName(a.topic), href: `/blog/topic/${a.topic}/` }, { label: a.title }]} />
          <Reveal y={10}>
            <Link href={`/blog/topic/${a.topic}/`} className="tag tag--soft">
              {topicName(a.topic)}
            </Link>
          </Reveal>
          <SplitWords text={a.title} className="h1 hero__title story__title" />
          <Reveal delay={0.35} className="article-hero__meta">
            <span className="avatar" aria-hidden="true">
              <Icon name="users" size={18} />
            </span>
            <span>
              <strong>{author.name}</strong>
              <span>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                {a.updated && a.updated !== a.date && (
                  <>
                    {" "}
                    · Updated <time dateTime={a.updated}>{formatDate(a.updated)}</time>
                  </>
                )}{" "}
                · {a.readMins} min read
              </span>
            </span>
          </Reveal>
        </div>
      </section>

      <div className="story__cover container">
        <Reveal className="story__cover-img story__cover-img--article">
          <Photo image={a.image} alt="" w={1600} h={680} priority sizes="100vw" />
        </Reveal>
      </div>

      <section className="section section--tight">
        <div className="container article-grid">
          <aside className="article-aside">
            <Toc items={a.sections.map((s) => ({ id: s.id, heading: s.heading }))} />
            <Share title={a.title} path={path} />
          </aside>

          <article className="prose">
            <p className="prose__lead">{a.excerpt}</p>

            <div className="takeaways">
              <p className="takeaways__title">
                <Icon name="spark" size={18} /> Key takeaways
              </p>
              <ul>
                {a.takeaways.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            {a.sections.map((s, i) => (
              <Fragment key={s.id}>
                <section className="prose__section">
                  <h2 id={s.id}>{s.heading}</h2>
                  {s.paragraphs.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                  {s.callout && (
                    <aside className="callout">
                      <Icon name="quote" size={20} />
                      <p>{s.callout}</p>
                    </aside>
                  )}
                </section>
                {i === 1 && (
                  <aside className="inline-cta">
                    <div>
                      <p className="eyebrow">How we build</p>
                      <p className="h4">AI-native engineering, with people accountable for every release.</p>
                    </div>
                    <Button href="/how-we-build/" variant="dark" size="sm">
                      See our process
                    </Button>
                  </aside>
                )}
              </Fragment>
            ))}

            {a.sources.length > 0 && (
              <div className="sources">
                <h2 className="h4">Sources</h2>
                <ol>
                  {a.sources.map((s) => (
                    <li key={s.title}>
                      {s.title}, <em>{s.publisher}</em>, {s.year}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="author-card">
              <span className="avatar avatar--lg" aria-hidden="true">
                <Icon name="users" size={24} />
              </span>
              <div>
                <p className="author-card__name">{author.name}</p>
                <p className="author-card__role">{author.role}</p>
                <p className="muted">{author.bio}</p>
              </div>
            </div>

            {service && (
              <Link href={`/${service.slug}/`} className="service-card service-card--row">
                <span>
                  <span className="eyebrow">Need help with this?</span>
                  <span className="h4">{service.name}</span>
                  <span className="muted">{service.menuText}</span>
                </span>
                <Icon name="arrowRight" size={22} />
              </Link>
            )}
          </article>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section--mist">
          <div className="container">
            <SectionHead eyebrow="Related reading" title="More on this topic" link={{ label: `All ${topicName(a.topic)} articles`, href: `/blog/topic/${a.topic}/` }} />
            <Stagger className="card-grid card-grid--3">
              {related.map((r) => (
                <StaggerItem key={r.slug}>
                  <ArticleCard a={r} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <NewsletterBand />
    </>
  );
}
