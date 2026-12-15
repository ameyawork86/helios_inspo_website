"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Icon } from "../ui/Icon";
import { cn } from "@/lib/utils";

export type SearchItem = { title: string; href: string; type: "Service" | "Industry" | "Case study" | "Article" | "Topic" | "Page"; text?: string };

const EASE = [0.22, 1, 0.36, 1] as const;
const TYPES: SearchItem["type"][] = ["Page", "Service", "Industry", "Case study", "Topic", "Article"];

function score(item: SearchItem, terms: string[]): number {
  const t = item.title.toLowerCase();
  const x = (item.text ?? "").toLowerCase();
  let s = 0;
  for (const term of terms) {
    if (t.startsWith(term)) s += 6;
    else if (t.includes(` ${term}`)) s += 4;
    else if (t.includes(term)) s += 3;
    else if (x.includes(term)) s += 1;
    else return 0; // every term must match somewhere
  }
  return s;
}

/** Command-palette search over services, industries, stories, topics and articles. */
export function SearchDialog({ open, onClose, items }: { open: boolean; onClose: () => void; items: SearchItem[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const results = useMemo(() => {
    const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return items.filter((i) => i.type === "Page" || i.type === "Service").slice(0, 8);
    return items
      .map((i) => ({ i, s: score(i, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s || TYPES.indexOf(a.i.type) - TYPES.indexOf(b.i.type))
      .slice(0, 12)
      .map((r) => r.i);
  }, [q, items]);

  useEffect(() => setActive(0), [q]);

  useEffect(() => {
    if (open) {
      lastFocus.current = document.activeElement as HTMLElement;
      window.__lenis?.stop();
      setTimeout(() => inputRef.current?.focus(), 30);
    } else {
      window.__lenis?.start();
      setQ("");
      lastFocus.current?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (item: SearchItem | undefined) => {
    if (!item) return;
    onClose();
    router.push(item.href);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "Tab") {
      e.preventDefault(); // keep focus inside the dialog
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onPointerDown={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="search"
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: EASE }}
            onKeyDown={onKey}
          >
            <div className="search__bar">
              <Icon name="search" size={20} />
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search services, case studies and articles"
                aria-label="Search"
                role="combobox"
                aria-expanded="true"
                aria-controls="search-results"
                aria-activedescendant={results[active] ? `sr-${active}` : undefined}
                autoComplete="off"
                spellCheck={false}
              />
              <kbd>Esc</kbd>
            </div>
            <ul id="search-results" ref={listRef} className="search__list" role="listbox" data-lenis-prevent>
              {!q && <li className="search__hint">Popular</li>}
              {results.length === 0 && (
                <li className="search__empty">
                  No results for “{q}”. Try “AI”, “Power BI” or “cloud”.
                </li>
              )}
              {results.map((r, i) => (
                <li
                  key={r.href}
                  id={`sr-${i}`}
                  data-idx={i}
                  role="option"
                  aria-selected={i === active}
                  className={cn("search__item", i === active && "is-active")}
                  onPointerMove={() => setActive(i)}
                  onClick={() => go(r)}
                >
                  <span className="search__type">{r.type}</span>
                  <span className="search__title">{r.title}</span>
                  <Icon name="arrowRight" size={16} className="search__go" />
                </li>
              ))}
            </ul>
            <div className="search__foot">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> to move
              </span>
              <span>
                <kbd>↵</kbd> to open
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
