"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { Fragment, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "li" | "article" | "span" | "header" | "p";
  once?: boolean;
  amount?: number;
};

/** Fade + rise when the element scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 28, as = "div", once = true, amount = 0.2 }: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as ElementType;
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.8, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** Parent that staggers its <StaggerItem> children into view. */
export function Stagger({
  children,
  className,
  as = "div",
  amount = 0.15,
  stagger = 0.08,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol" | "section";
  amount?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as ElementType;
  return (
    <Comp
      className={className}
      variants={{ ...groupVariants, show: { transition: { staggerChildren: stagger } } }}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as] as ElementType;
  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}

/**
 * Headline whose words rise out of a mask, one after another.
 * `highlight` words (exact match) get the `split__word--key` hook. Headlines stay one solid
 * brand colour, so the hook carries no colour of its own.
 */
export function SplitWords({
  text,
  className,
  as = "h1",
  delay = 0.1,
  highlight = [],
  inView = false,
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  delay?: number;
  highlight?: string[];
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as as ElementType;
  const lines = text.split("\n");
  let i = 0;
  const animateProps = inView
    ? { whileInView: { y: "0%" }, viewport: { once: true, amount: 0.6 } }
    : { animate: { y: "0%" } };
  return (
    <Tag className={cn("split", className)} aria-label={text.replace(/\n/g, " ")}>
      {lines.map((line, li) => (
        <span key={li} className="split__line" aria-hidden="true">
          {line.split(" ").map((word, wi) => {
            const idx = i++;
            return (
              <Fragment key={wi}>
                <span className="split__mask">
                  <motion.span
                    className={cn("split__word", highlight.includes(word.replace(/[.,]/g, "")) && "split__word--key")}
                    initial={reduce ? false : { y: "110%" }}
                    {...animateProps}
                    transition={{ duration: 0.9, ease: EASE, delay: delay + idx * 0.06 }}
                  >
                    {word}
                  </motion.span>
                </span>{" "}
              </Fragment>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
