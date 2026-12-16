import Link from "next/link";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";
import { BrandLogo } from "../ui/BrandLogo";
import type { Article, CaseStudy } from "@/data/types";
import { industryName, topicName, getAuthor } from "@/lib/content";
import { formatDate, cn } from "@/lib/utils";

/** Outcome-led case-study card (thoughtbot style). The whole card is the link. */
export function CaseCard({ c, size = "md", priority }: { c: CaseStudy; size?: "md" | "lg"; priority?: boolean }) {
  return (
    <Link href={`/casestudy/${c.slug}/`} className={cn("case-card", `case-card--${size}`)}>
      <span className="case-card__media">
        <Photo image={c.image} alt="" w={size === "lg" ? 1200 : 800} h={size === "lg" ? 760 : 560} priority={priority} />
        <span className="case-card__metric">
          <strong>{c.metrics[0]?.value}</strong> {c.metrics[0]?.label}
        </span>
      </span>
      <span className="case-card__body">
        <span className="tags">
          <span className="tag">{industryName(c.industry)}</span>
          <span className="tag tag--soft">{c.tag}</span>
        </span>
        <span className="case-card__title">{c.title}</span>
        <span className="case-card__summary">{c.summary}</span>
        <span className="case-card__more">
          Read the story <Icon name="arrowRight" size={16} />
        </span>
      </span>
    </Link>
  );
}

/** The SOL BI product card that sits in proof rows (external link). */
export function SolBiCard() {
  return (
    <a href="https://solbi.ai" target="_blank" rel="noopener noreferrer" className="case-card case-card--product">
      <span className="case-card__media case-card__media--product">
        <BrandLogo brand={{ key: "solbi", name: "SOL BI" }} height={30} onDark />
        <span className="solbi-q">“Which region missed its margin target last quarter?”</span>
      </span>
      <span className="case-card__body">
        <span className="tags">
          <span className="tag">Group product</span>
          <span className="tag tag--soft">GenAI BI</span>
        </span>
        <span className="case-card__title">SOL BI: ask your business data in plain language</span>
        <span className="case-card__summary">A Helios Group product for business and data leaders.</span>
        <span className="case-card__more">
          Visit solbi.ai <Icon name="arrowUpRight" size={16} />
        </span>
      </span>
    </a>
  );
}

/** Article card (Simform style): image, topic label, title, date/author, read time. */
export function ArticleCard({ a, variant = "default" }: { a: Article; variant?: "default" | "row" | "text" }) {
  const author = getAuthor(a.author);
  return (
    <Link href={`/blog/${a.slug}/`} className={cn("article-card", `article-card--${variant}`)}>
      {variant !== "text" && (
        <span className="article-card__media">
          <Photo image={a.image} alt="" w={variant === "row" ? 320 : 720} h={variant === "row" ? 220 : 440} />
        </span>
      )}
      <span className="article-card__body">
        <span className="article-card__topic">{topicName(a.topic)}</span>
        <span className="article-card__title">{a.title}</span>
        {variant === "text" && <span className="article-card__excerpt">{a.excerpt}</span>}
        <span className="article-card__meta">
          <time dateTime={a.date}>{formatDate(a.date)}</time>
          <span aria-hidden="true">·</span>
          {a.readMins} min read
          {variant !== "row" && (
            <>
              <span aria-hidden="true">·</span>
              {author.name}
            </>
          )}
        </span>
      </span>
      <span className="article-card__arrow" aria-hidden="true">
        <Icon name="arrowUpRight" size={18} />
      </span>
    </Link>
  );
}
