"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { Icon } from "../ui/Icon";
import { scrollToTarget } from "../layout/SmoothScroll";
import { cn } from "@/lib/utils";

/** Thin amber bar under the header that fills as the article is read. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  return <motion.div className="read-progress" style={{ scaleX }} aria-hidden="true" />;
}

/** Sticky table of contents with scroll-spy. */
export function Toc({ items }: { items: { id: string; heading: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  // Scroll-spy: the active heading is the last one whose top has passed the header line.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      let current = items[0]?.id;
      for (const i of items) {
        const el = document.getElementById(i.id);
        if (el && el.getBoundingClientRect().top <= 140) current = i.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav className="toc" aria-label="On this page">
      <p className="toc__title">On this page</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={cn("toc__link", active === i.id && "is-active")}
              aria-current={active === i.id ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                setActive(i.id);
                scrollToTarget(`#${i.id}`);
                history.replaceState(null, "", `#${i.id}`);
              }}
            >
              {active === i.id && <motion.span layoutId="toc-active" className="toc__marker" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              {i.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Copy link, LinkedIn, X and email share buttons. */
export function Share({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const [url, setUrl] = useState(`https://www.heliossolutions.co${path}`);
  useEffect(() => setUrl(window.location.origin + path), [path]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const t = document.createElement("textarea");
      t.value = url;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const enc = encodeURIComponent;
  return (
    <div className="share">
      <span className="share__label">Share</span>
      <button type="button" className="share__btn" onClick={copy} aria-label="Copy link">
        <Icon name={copied ? "check" : "link"} size={16} />
      </button>
      <a className="share__btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
        <Icon name="linkedin" size={16} />
      </a>
      <a className="share__btn" href={`https://x.com/intent/post?url=${enc(url)}&text=${enc(title)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
        <Icon name="x" size={16} />
      </a>
      <a className="share__btn" href={`mailto:?subject=${enc(title)}&body=${enc(url)}`} aria-label="Share by email">
        <Icon name="mail" size={16} />
      </a>
      <span className={cn("share__toast", copied && "is-on")} role="status">
        {copied ? "Link copied" : ""}
      </span>
    </div>
  );
}

/** Shows `step` items, then reveals more with a button. Children are pre-rendered server nodes. */
export function LoadMore({ nodes, step = 6, label = "Load more articles" }: { nodes: ReactNode[]; step?: number; label?: string }) {
  const [n, setN] = useState(step);
  return (
    <>
      <div className="card-grid card-grid--3">
        {nodes.slice(0, n).map((node, i) => (
          <motion.div key={i} initial={i >= step ? { opacity: 0, y: 20 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: (i % step) * 0.05 }}>
            {node}
          </motion.div>
        ))}
      </div>
      {n < nodes.length && (
        <div className="hub__more">
          <button type="button" className="btn btn--secondary btn--lg" onClick={() => setN((v) => v + step)}>
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label" data-text={label}>
              <span>{label}</span>
            </span>
          </button>
          <p className="small muted">
            Showing {Math.min(n, nodes.length)} of {nodes.length}
          </p>
        </div>
      )}
    </>
  );
}
