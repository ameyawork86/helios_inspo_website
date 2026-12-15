"use client";

import { AnimatePresence, motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Icon } from "../ui/Icon";
import { SelectField } from "../forms/fields";

export type CaseMeta = { slug: string; title: string; summary: string; industry: string; industryLabel: string; services: string[]; tech: string[]; tag: string; client: string };
type Opt = { label: string; value: string };

const PAGE = 12;

/**
 * Filterable case-study grid. Cards are server-rendered and passed in as nodes, so every
 * story is in the HTML; this component only decides which to show. Filter state lives in
 * the URL (?industry=&service=&tech=&q=) so filtered views can be shared and linked.
 */
export function CaseHub({
  items,
  cards,
  industries,
  services,
  tech,
}: {
  items: CaseMeta[];
  cards: Record<string, ReactNode>;
  industries: Opt[];
  services: Opt[];
  tech: Opt[];
}) {
  const params = useSearchParams();
  const [industry, setIndustry] = useState("");
  const [service, setService] = useState("");
  const [techSel, setTech] = useState("");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);

  const [ready, setReady] = useState(false);
  const lastWritten = useRef<string | null>(null);

  // Read the URL on load and on outside navigation (links from service pages arrive pre-filtered).
  // Updates the hub made itself (lastWritten) are ignored, so typing never loops.
  const paramString = params.toString();
  useEffect(() => {
    if (lastWritten.current === paramString) return;
    const sp = new URLSearchParams(paramString);
    setIndustry(sp.get("industry") ?? "");
    setService(sp.get("service") ?? "");
    setTech(sp.get("tech") ?? "");
    setQ(sp.get("q") ?? "");
    setReady(true);
  }, [paramString]);

  // Write state back to the URL without a navigation (only after the first read).
  useEffect(() => {
    if (!ready) return;
    const sp = new URLSearchParams();
    if (industry) sp.set("industry", industry);
    if (service) sp.set("service", service);
    if (techSel) sp.set("tech", techSel);
    if (q) sp.set("q", q);
    const qs = sp.toString();
    lastWritten.current = qs;
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
    if (url !== `${window.location.pathname}${window.location.search}`) window.history.replaceState(null, "", url);
    setShown(PAGE);
  }, [ready, industry, service, techSel, q]);

  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((c) => {
      if (industry && c.industry !== industry) return false;
      if (service && !c.services.includes(service)) return false;
      if (techSel && !c.tech.includes(techSel)) return false;
      if (terms.length) {
        const hay = `${c.title} ${c.summary} ${c.industryLabel} ${c.tag} ${c.client} ${c.tech.join(" ")}`.toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
  }, [items, industry, service, techSel, q]);

  const active = [
    industry && { key: "industry", label: industries.find((o) => o.value === industry)?.label ?? industry, clear: () => setIndustry("") },
    service && { key: "service", label: services.find((o) => o.value === service)?.label ?? service, clear: () => setService("") },
    techSel && { key: "tech", label: techSel, clear: () => setTech("") },
    q && { key: "q", label: `“${q}”`, clear: () => setQ("") },
  ].filter(Boolean) as { key: string; label: string; clear: () => void }[];

  const clearAll = () => {
    setIndustry("");
    setService("");
    setTech("");
    setQ("");
  };

  return (
    <div className="hub">
      <div className="hub__filters" role="search" aria-label="Filter case studies">
        <SelectField label="Industry" name="industry" value={industry} onChange={setIndustry} options={[{ label: "All industries", value: "" }, ...industries]} />
        <SelectField label="Service" name="service" value={service} onChange={setService} options={[{ label: "All services", value: "" }, ...services]} />
        <SelectField label="Technology" name="tech" value={techSel} onChange={setTech} options={[{ label: "All technologies", value: "" }, ...tech]} />
        <div className="field">
          <label className="field__label" htmlFor="hub-q">
            Search
          </label>
          <div className="hub__search">
            <Icon name="search" size={18} />
            <input id="hub-q" className="field__control" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stories" />
          </div>
        </div>
      </div>

      <div className="hub__status" aria-live="polite">
        <strong>
          {filtered.length} {filtered.length === 1 ? "story" : "stories"}
        </strong>
        <AnimatePresence initial={false}>
          {active.map((a) => (
            <motion.button
              key={a.key}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="chip is-on hub__chip"
              onClick={a.clear}
              aria-label={`Remove filter ${a.label}`}
            >
              {a.label} <Icon name="close" size={14} />
            </motion.button>
          ))}
        </AnimatePresence>
        {active.length > 0 && (
          <button className="hub__clear" onClick={clearAll}>
            Clear filters
          </button>
        )}
      </div>

      <motion.div layout className="card-grid card-grid--3 hub__grid">
        <AnimatePresence mode="popLayout">
          {filtered.slice(0, shown).map((c) => (
            <motion.div
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {cards[c.slug]}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="hub__empty">
          <p className="h4">No stories match these filters yet.</p>
          <p className="muted">Try fewer filters, or tell us about your project and we will show you the closest work we have done.</p>
          <button className="btn btn--secondary btn--md hub__empty-btn" onClick={clearAll}>
            <span className="btn__label" data-text="Clear filters">
              <span>Clear filters</span>
            </span>
          </button>
        </div>
      )}

      {filtered.length > shown && (
        <div className="hub__more">
          <button className="btn btn--secondary btn--lg" onClick={() => setShown((s) => s + PAGE)}>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label" data-text={`Load more stories (${filtered.length - shown})`}>
              <span>Load more stories ({filtered.length - shown})</span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
