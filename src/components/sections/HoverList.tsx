"use client";

import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Photo } from "../ui/Photo";
import { Icon } from "../ui/Icon";
import type { ImageKey } from "@/data/images";

export type HoverRow = { href: string; title: string; text: string; image: ImageKey; isNew?: boolean; meta?: string };

/** Large link rows; a photo follows the cursor over the hovered row (fine pointers only). */
export function HoverList({ rows }: { rows: HoverRow[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  return (
    <ul className="hlist" ref={ref} onPointerMove={move} onPointerLeave={() => setActive(null)}>
      {rows.map((row, i) => (
        <li key={row.href}>
          <Link href={row.href} className="hlist__row" onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}>
            <span className="hlist__title">
              {row.title}
              {row.isNew && <span className="badge-new">New</span>}
            </span>
            <span className="hlist__text">{row.text}</span>
            <span className="hlist__go" aria-hidden="true">
              <Icon name="arrowUpRight" size={20} />
            </span>
          </Link>
        </li>
      ))}
      <AnimatePresence>
        {active !== null && (
          <motion.span
            className="hlist__float"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span key={active} className="hlist__img" initial={{ clipPath: "inset(100% 0 0 0)" }} animate={{ clipPath: "inset(0% 0 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <Photo image={rows[active].image} alt="" w={480} h={340} />
              </motion.span>
            </AnimatePresence>
          </motion.span>
        )}
      </AnimatePresence>
    </ul>
  );
}
