import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { topicsWithCounts } from "@/lib/content";

export const metadata: Metadata = pageMetadata(
  {
    title: "Insight topics: AI, data and cloud",
    description:
      "Browse all 21 Helios Solutions topic hubs: generative AI, AI agents, data and BI, cloud, DevOps, architecture, web, mobile, e-commerce, IoT and more.",
  },
  "/blog/topic/",
);

export default function TopicsPage() {
  const topics = topicsWithCounts();
  return (
    <>
      <PageHero
        className="hero--insights"
        size="sm"
        crumbs={[{ label: "Insights", href: "/blog/" }, { label: "Topics" }]}
        eyebrow="Topic hubs"
        title="Every topic Helios Solutions writes about"
        lead={`${topics.length} hubs, each with an expert introduction, key guides and every related article.`}
      />
      <section className="section">
        <div className="container">
          <Stagger className="topic-grid topic-grid--all">
            {topics.map((t) => (
              <StaggerItem key={t.slug}>
                <Link href={`/blog/topic/${t.slug}/`} className="topic-card">
                  <span className="topic-card__name">{t.name}</span>
                  <span className="topic-card__text">{t.intro.split(". ")[0]}.</span>
                  <span className="topic-card__count">
                    {t.count} {t.count === 1 ? "article" : "articles"}
                  </span>
                  <span className="topic-card__go">
                    Open hub <Icon name="arrowRight" size={14} />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <NewsletterBand />
    </>
  );
}
