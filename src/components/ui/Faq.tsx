"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Icon } from "./Icon";
import type { Faq as FaqItem } from "@/data/types";
import { cn } from "@/lib/utils";

/**
 * Accordion FAQ with FAQPage structured data. One item open at a time. Every answer is
 * rendered into the HTML (collapsed ones are hidden, not removed), so search engines and
 * AI tools can read the same text the FAQPage markup declares.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <div className="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={cn("faq__item", isOpen && "is-open")}>
            <h3 className="faq__q">
              <button aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-btn-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true">
                  <Icon name="plus" size={20} />
                </span>
              </button>
            </h3>
            <motion.div
              id={`faq-${i}`}
              role="region"
              aria-labelledby={`faq-btn-${i}`}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="faq__a"
              initial={false}
              animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
            >
              <p>{f.a}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
