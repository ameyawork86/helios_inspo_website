"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "../ui/Icon";
import { cn } from "@/lib/utils";

export type ArticleMeta = { slug: string; title: string; excerpt: string; topic: string; topics: string[]; topicName: string };

const PER_PAGE = 6;

/** Latest-articles grid with live search, topic chips and numbered pagination. */
export function BlogExplorer({
  items,
  cards,
  topics,
}: {
  items: ArticleMeta[];
  cards: Record<string, ReactNode>;
  topics: { slug: string; short: string }[];
}) {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState("");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter(
      (a) =>
        (!topic || a.topics.includes(topic)) &&
        terms.every((t) => `${a.title} ${a.excerpt} ${a.topicName}`.toLowerCase().includes(t)),
    );
  }, [items, q, topic]);

  useEffect(() => setPage(1), [q, topic]);
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const view = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const go = (p: number) => {
    setPage(p);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="explorer" ref={top}>
      <div className="explorer__bar">
        <div className="explorer__search">
          <Icon name="search" size={20} />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" aria-label="Search articles" />
          {q && (
            <button onClick={() => setQ("")} aria-label="Clear search">
              <Icon name="close" size={16} />
            </button>
          )}
        </div>
        <div className="explorer__chips" role="toolbar" aria-label="Filter by topic">
          <button className={cn("chip", !topic && "is-on")} onClick={() => setTopic("")} aria-pressed={!topic}>
            All
          </button>
          {topics.map((t) => (
            <button key={t.slug} className={cn("chip", topic === t.slug && "is-on")} onClick={() => setTopic(topic === t.slug ? "" : t.slug)} aria-pressed={topic === t.slug}>
              {t.short}
            </button>
          ))}
        </div>
      </div>

      <p className="explorer__count" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        {q && ` for “${q}”`}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${page}-${topic}-${q}`}
          className="card-grid card-grid--3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {view.map((a) => (
            <div key={a.slug}>{cards[a.slug]}</div>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="hub__empty">
          <p className="h4">No articles match that search.</p>
          <p className="muted">Try a broader word such as “AI”, “cloud” or “data”.</p>
        </div>
      )}

      {pages > 1 && (
        <nav className="pager" aria-label="Pagination">
          <button className="pager__btn" disabled={page === 1} onClick={() => go(page - 1)} aria-label="Previous page">
            <Icon name="arrowLeft" size={18} />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <button key={p} className={cn("pager__num", p === page && "is-on")} onClick={() => go(p)} aria-current={p === page ? "page" : undefined}>
              {p}
            </button>
          ))}
          <button className="pager__btn" disabled={page === pages} onClick={() => go(page + 1)} aria-label="Next page">
            <Icon name="arrowRight" size={18} />
          </button>
        </nav>
      )}
    </div>
  );
}
