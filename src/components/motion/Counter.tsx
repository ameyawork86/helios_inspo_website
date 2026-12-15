"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion, animate } from "motion/react";
import { parseStat } from "@/lib/utils";

/** Counts a stat like "200+" or "6M+" up from zero when it scrolls into view. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const { prefix, num, suffix, decimals } = parseStat(value);
  const [display, setDisplay] = useState(value);
  const armed = useRef(false);

  // Years (e.g. 2006) count from a nearby value, not from zero.
  const from = num !== null && num > 1900 && num < 2100 ? num - 30 : 0;

  // Server HTML carries the real value (SEO, no-JS). After mount, reset to the start
  // value while the stat is still off-screen, so the count-up never flickers.
  useEffect(() => {
    if (num === null || reduce) return;
    const el = ref.current;
    if (el && el.getBoundingClientRect().top > window.innerHeight) {
      armed.current = true;
      setDisplay(`${prefix}${from.toFixed(decimals)}${suffix}`);
    }
  }, [num, reduce, prefix, suffix, decimals, from]);

  useEffect(() => {
    // Stats already on screen at load keep their server value (no flash back to zero).
    if (num === null || reduce || !inView || !armed.current) return;
    const controls = animate(from, num, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(`${prefix}${v.toFixed(decimals)}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, num, prefix, suffix, decimals, reduce]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
