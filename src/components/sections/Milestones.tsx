"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Vertical timeline whose line draws as you scroll; each milestone lights up as it passes the middle. */
export function Milestones({ items }: { items: { year: string; text: string }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <ol className="milestones" ref={ref}>
      <span className="milestones__line" aria-hidden="true">
        <motion.span className="milestones__fill" style={{ scaleY }} />
      </span>
      {items.map((m, i) => (
        <motion.li
          key={m.year}
          className="milestones__item"
          initial={{ opacity: 0.25, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "0px 0px -45% 0px", once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i === 0 ? 0.1 : 0 }}
        >
          <span className="milestones__dot" aria-hidden="true" />
          <span className="milestones__year">{m.year}</span>
          <p className="milestones__text">{m.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
