"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Photo } from "../ui/Photo";
import { ArrowLink } from "../ui/Button";
import type { ImageKey } from "@/data/images";

export type StackItem = {
  title: string;
  text: string;
  href: string;
  cta: string;
  image: ImageKey;
  chips: { label: string; href: string }[];
};

function StackCard({ item, i, n, progress }: { item: StackItem; i: number; n: number; progress: MotionValue<number> }) {
  const reduce = useReducedMotion();
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (n - 1 - i) * 0.045]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / n)], [0, i === n - 1 ? 0 : 0.45]);
  const imgY = useTransform(progress, [start - 1 / n, start + 1 / n], ["-8%", "8%"]);
  return (
    <div className="stack__slot" style={{ top: `calc(var(--header-h) + 24px + ${i * 22}px)` }}>
      <motion.article className="stack__card" style={{ scale, transformOrigin: "50% 0%" }}>
        <div className="stack__copy">
          <h3 className="h2 stack__title">{item.title}</h3>
          <p className="stack__text">{item.text}</p>
          <ul className="chips">
            {item.chips.map((c) => (
              <li key={c.href}>
                <Link className="chip chip--link" href={c.href}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
          <ArrowLink href={item.href}>
            {item.cta}
          </ArrowLink>
        </div>
        <div className="stack__media grain">
          <motion.div className="stack__img" style={{ y: reduce ? 0 : imgY }}>
            <Photo image={item.image} alt="" w={900} h={900} />
          </motion.div>
        </div>
        <motion.span className="stack__dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.article>
    </div>
  );
}

/** Scroll-stacked service panels: each sticks, then shrinks and dims as the next slides over it. */
export function ServicesStack({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="stack">
      {items.map((item, i) => (
        <StackCard key={item.title} item={item} i={i} n={items.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
