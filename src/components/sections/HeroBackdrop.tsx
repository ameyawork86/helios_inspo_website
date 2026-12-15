"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Light hero ground: soft sage and dawn glows drifting behind the copy, and the Helios sun
 * rising at the horizon with its arc linework. The glows lean towards the pointer and the
 * sun sinks slightly as the page scrolls.
 */
export function HeroBackdrop({ variant = "home", className }: { variant?: "home" | "page" | "compact"; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const sunY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 140]);
  const fade = useTransform(scrollY, [0, 600], [1, reduce ? 1 : 0.4]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        el.style.setProperty("--px", x.toFixed(3));
        el.style.setProperty("--py", y.toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div ref={ref} className={cn("backdrop", `backdrop--${variant}`, className)} aria-hidden="true">
      <motion.div className="backdrop__blobs" style={{ opacity: fade }}>
        <span className="blob blob--1" />
        <span className="blob blob--2" />
        <span className="blob blob--3" />
      </motion.div>
      <motion.div className="backdrop__sun" style={{ y: sunY }}>
        <span className="backdrop__sun-core" />
        <svg viewBox="0 0 1000 500" className="backdrop__arcs" preserveAspectRatio="xMidYMax meet">
          {[0, 1, 2, 3].map((i) => (
            <motion.path
              key={i}
              d={`M ${120 - i * 60} 500 A ${380 + i * 60} ${380 + i * 60} 0 0 1 ${880 + i * 60} 500`}
              fill="none"
              stroke="url(#arcGrad)"
              strokeWidth={1}
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.55 - i * 0.12 }}
              transition={{ duration: 2.2, delay: 0.3 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
          ))}
          <defs>
            <linearGradient id="arcGrad" x1="0" x2="1">
              <stop offset="0" stopColor="#F5A623" stopOpacity="0" />
              <stop offset="0.5" stopColor="#F5A623" />
              <stop offset="1" stopColor="#C8372A" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>
      <div className="backdrop__vignette" />
      <div className="backdrop__noise grain" />
    </div>
  );
}
