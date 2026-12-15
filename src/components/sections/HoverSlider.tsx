"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";
import type { ImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

export type SlideItem = { title: string; text: string; href: string; image: ImageKey; meta?: string };

/**
 * Animated hover slideshow: large titles on the left; hovering or focusing one wipes its
 * photo in on the right with a clip-path reveal. Auto-advances until the visitor interacts.
 */
export function HoverSlider({ items, auto = 5000 }: { items: SlideItem[]; auto?: number }) {
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      if (!touched.current) setActive((a) => (a + 1) % items.length);
    }, auto);
    return () => window.clearInterval(t);
  }, [auto, items.length]);

  const pick = (i: number) => {
    touched.current = true;
    setActive(i);
  };

  return (
    <div className="hslider">
      <ul className="hslider__list">
        {items.map((it, i) => (
          <li key={it.href}>
            <Link
              href={it.href}
              className={cn("hslider__item", active === i && "is-active")}
              onPointerEnter={() => pick(i)}
              onFocus={() => pick(i)}
            >
              <span className="hslider__index">{String(i + 1).padStart(2, "0")}</span>
              <span className="hslider__title">
                <span data-text={it.title}>{it.title}</span>
              </span>
              <span className="hslider__text">{it.text}</span>
              <Icon name="arrowUpRight" size={26} className="hslider__arrow" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="hslider__stage" aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="hslider__img"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 16px)", scale: 1.15 }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 16px)", scale: 1 }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Photo image={items[active].image} alt="" w={1000} h={1200} />
          </motion.div>
        </AnimatePresence>
        <div className="hslider__caption">
          <span>{items[active].meta ?? items[active].title}</span>
          <span className="hslider__count">
            {active + 1} / {items.length}
          </span>
        </div>
        <div className="hslider__bar">
          <span key={active} className="hslider__bar-fill" style={{ animationDuration: `${auto}ms` }} />
        </div>
      </div>
    </div>
  );
}
