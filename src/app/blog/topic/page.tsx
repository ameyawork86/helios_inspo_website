import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { NewsletterBand } from "@/components/sections/NewsletterBand";
import { topicsWithCounts } from "@/lib/content";

export const metadata: Metadata = {
  title: "All topics",
  description: "Browse every Helios Solutions insights hub: AI, data, cloud, engineering and delivery.",
  alternates: { canonical: "/blog/topic/" },
};

export default function TopicsPage() {
  const topics = topicsWithCounts();
  return (
    <>
      <PageHero
        size="sm"
        crumbs={[{ label: "Insights", href: "/blog/" }, { label: "Topics" }]}
        eyebrow="Topic hubs"
        title="Every topic we write about"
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
