"use client";

import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from "react";
import { scrollToTarget } from "../layout/SmoothScroll";
import { Reveal } from "../motion/Reveal";
import { cn } from "@/lib/utils";

type Step = { title: string; text: string };

/* Line-art drawings (200x150). Picked per step from keywords in the title. */
const ART: Record<string, string[]> = {
  plan: [
    "M60 20h80a8 8 0 0 1 8 8v104a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8V28a8 8 0 0 1 8-8Z",
    "M82 14h36v14H82z",
    "M70 56l6 6 12-12M96 56h36",
    "M70 86l6 6 12-12M96 86h36",
    "M70 116h62",
  ],
  design: [
    "M30 30h140v90H30z",
    "M30 50h140",
    "M50 70h40v30H50zM110 70h40M110 85h30M110 100h40",
    "M100 120v18M70 138h60",
  ],
  build: [
    "M28 26h144a6 6 0 0 1 6 6v86a6 6 0 0 1-6 6H28a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6Z",
    "M22 44h156",
    "M34 35h0M44 35h0M54 35h0",
    "m76 70-16 14 16 14M124 70l16 14-16 14M108 62 92 106",
  ],
  review: [
    "M40 18h72l28 28v86H40z",
    "M112 18v28h28",
    "M56 64h56M56 80h40M56 96h48",
    "M150 118a24 24 0 1 1-48 0 24 24 0 0 1 48 0Z",
    "M143 135l18 18",
    "m116 118 7 7 13-14",
  ],
  launch: [
    "M100 18c22 16 30 44 22 78H78c-8-34 0-62 22-78Z",
    "M100 52a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z",
    "M78 80 58 102l22 2M122 80l20 22-22 2",
    "M90 110c0 14 4 22 10 30 6-8 10-16 10-30",
  ],
  run: [
    "M24 130h156",
    "M24 130V24",
    "M30 104l30-26 24 18 30-42 26 22 34-40",
    "M154 36h10v10",
    "M40 140h0M80 140h0M120 140h0M160 140h0",
  ],
  people: [
    "M70 58a18 18 0 1 1 0-36 18 18 0 0 1 0 36Z",
    "M130 58a18 18 0 1 1 0-36 18 18 0 0 1 0 36Z",
    "M36 124c2-30 16-48 34-48s32 18 34 48",
    "M96 124c2-30 16-48 34-48s32 18 34 48",
  ],
};

function pickArt(title: string): string[] {
  const t = title.toLowerCase();
  if (/(review|test|interview|profile|measure|audit|assess)/.test(t)) return ART.review;
  if (/(release|ship|cut over|launch|offer|production|go live|deploy)/.test(t)) return ART.launch;
  if (/(run|optimi|improve|support|monitor|onboard|scale|evolve)/.test(t)) return ART.run;
  if (/(architect|design|advise|prototype|ux)/.test(t)) return ART.design;
  if (/(call|understand|workshop|apply|partner|meet)/.test(t)) return ART.people;
  if (/(build|develop|migrat|proof|sprint|code|integrat)/.test(t)) return ART.build;
  return ART.plan;
}

function ArtPath({ d, progress, i, n }: { d: string; progress: MotionValue<number>; i: number; n: number }) {
  const len = useTransform(progress, [i / n, (i + 0.75) / n], [0, 1], { clamp: true });
  return <motion.path d={d} style={{ pathLength: len }} />;
}

export function ProcessStepper({
  eyebrow,
  title,
  intro,
  steps,
  tinted = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  steps: Step[];
  /** Sits on the tinted porcelain ground instead of white. */
  tinted?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const n = steps.length;
  const span = Math.max(1, n - 1);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [active, setActive] = useState(0);

  // Head of the pill follows scroll; the tail lags on a spring, so it stretches like liquid.
  const pos = useTransform(scrollYProgress, (p) => Math.min(n - 1, Math.max(0, p * n - 0.5)));
  const tail = useSpring(pos, { stiffness: 120, damping: 20, mass: 0.6 });
  const left = useTransform([pos, tail] as MotionValue<number>[], ([a, b]: number[]) => `${(Math.min(a, b) / span) * 100}%`);
  const width = useTransform([pos, tail] as MotionValue<number>[], ([a, b]: number[]) => `calc(${(Math.abs(a - b) / span) * 100}% + 28px)`);
  const fill = useTransform(pos, (v) => `${(v / span) * 100}%`);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const i = Math.min(n - 1, Math.max(0, Math.floor(p * n)));
    if (i !== active) setActive(i);
  });

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + ((i + 0.5) / n) * scrollable;
    scrollToTarget(top, 0);
  };

  return (
    <section className={cn("stepper", tinted && "stepper--tint")} aria-label={title}>
      {/* Desktop: pinned, scroll-driven */}
      <div ref={ref} className="stepper__track" style={{ height: `${Math.max(n, 3) * 75 + 60}vh` }}>
        <div className="stepper__pin">
          <div className="container stepper__grid">
            <div className="stepper__head">
              {eyebrow && <span className="eyebrow">{eyebrow}</span>}
              <h2 className="h2">{title}</h2>
              {intro && <p className="lead">{intro}</p>}
              <div className="ruler" role="tablist" aria-label="Steps">
                <div className="ruler__line">
                  <motion.span className="ruler__fill" style={{ width: fill }} />
                </div>
                <motion.span className="ruler__pill" style={reduce ? { left: `${(active / span) * 100}%`, width: 28 } : { left, width }} />
                {steps.map((s, i) => (
                  <button
                    key={s.title}
                    role="tab"
                    aria-selected={active === i}
                    className={cn("ruler__dot", i <= active && "is-done", i === active && "is-active")}
                    style={{ left: `${(i / span) * 100}%` }}
                    onClick={() => goTo(i)}
                    aria-label={`Step ${i + 1}: ${s.title}`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <ol className="ruler__labels">
                {steps.map((s, i) => (
                  <li key={s.title} className={cn(i === active && "is-active")} style={{ left: `${(i / span) * 100}%` }}>
                    {s.title}
                  </li>
                ))}
              </ol>
            </div>

            <div className="stepper__stage">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  className="stepper__card"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, y: active === i ? 0 : active > i ? -30 : 30, filter: active === i ? "blur(0px)" : "blur(6px)" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden={active !== i}
                >
                  <svg className="stepper__art" viewBox="0 0 200 150" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    {pickArt(s.title).map((d, k) => (
                      <ArtPath key={k} d={d} progress={scrollYProgress} i={i} n={n} />
                    ))}
                  </svg>
                  <span className="stepper__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile and small screens: vertical timeline that draws as you scroll */}
      <div className="container stepper__mobile">
        <div className="stepper__head">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="h2">{title}</h2>
          {intro && <p className="lead">{intro}</p>}
        </div>
        <ol className="timeline">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="timeline__item" delay={i * 0.05}>
              <span className="timeline__num">{i + 1}</span>
              <div>
                <h3 className="h4">{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
