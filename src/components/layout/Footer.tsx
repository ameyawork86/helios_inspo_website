"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Logo } from "./Logo";
import { Button } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Newsletter } from "../forms/Newsletter";
import { scrollToTarget } from "./SmoothScroll";
import { brands } from "@/data/registry";
import { BrandLogo, hasBrandLogo } from "@/components/ui/BrandLogo";

const cols = [
  {
    title: "Services",
    links: [
      ["Generative & agentic AI", "/generative-ai/"],
      ["Artificial intelligence", "/artificial-intelligence/"],
      ["Data & analytics", "/big-data-analytics/"],
      ["Cloud computing", "/cloud-computing/"],
      ["Software product engineering", "/software-product-engineering/"],
      ["Legacy modernisation", "/legacy-modernisation/"],
      ["Talent on demand", "/talent-on-demand/"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["Healthcare", "/healthcare-solutions/"],
      ["Manufacturing", "/manufacturing-software-solutions/"],
      ["Retail & e-commerce", "/retail-and-ecommerce-solutions/"],
      ["All industries", "/industries/"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Case studies", "/casestudy/"],
      ["Insights (blog)", "/blog/"],
      ["Topic hubs", "/blog/topic/"],
      ["How we build", "/how-we-build/"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about-us/"],
      ["Management team", "/management-team/"],
      ["Helios Group", "/helios-group/"],
      ["Careers", "/careers/"],
      ["Partner with us", "/partner-with-us/"],
      ["Contact", "/connect-with-us/"],
    ],
  },
] as const;

const RIDGES = [
  { d: "M0 250C160 190 330 225 520 200S860 150 1040 195 1300 225 1440 185V420H0Z", fill: "#0d4d66", k: 1 },
  { d: "M0 285C200 245 390 300 610 258S990 228 1190 268 1390 248 1440 255V420H0Z", fill: "#093f56", k: 0.8 },
  { d: "M0 318C240 288 430 338 700 300S1100 288 1440 308V420H0Z", fill: "#063146", k: 0.6 },
  { d: "M0 350C300 330 560 372 830 345S1250 338 1440 352V420H0Z", fill: "#032537", k: 0.4 },
  { d: "M0 385C360 368 720 398 1080 377S1390 382 1440 380V420H0Z", fill: "#00131d", k: 0.15 },
];

function Ridge({ d, fill, k, progress, reduce }: { d: string; fill: string; k: number; progress: MotionValue<number>; reduce: boolean | null }) {
  const y = useTransform(progress, [0, 1], [reduce ? 0 : 140 * k, 0]);
  return <motion.path d={d} fill={fill} style={{ y }} />;
}

export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const sunY = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 170, 0]);
  const glow = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="horizon" ref={ref}>
        <motion.div className="horizon__glow" style={{ opacity: glow }} aria-hidden="true" />
        <div className="container horizon__cta">
          <span className="eyebrow">Next step</span>
          <h2 className="h-display horizon__title">
            Start with a <span className="text-gradient">30-minute</span> call
          </h2>
          <p className="lead lead--light">
            Talk to a senior engineer about a product, a team or an AI idea. We reply within one working day.
          </p>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/casestudy/" variant="ghost-light" size="lg">
              See our work
            </Button>
          </div>
        </div>
        {/* The sun sits outside the ridge SVG: that SVG stretches to fill the band
            (preserveAspectRatio="none"), which would squash a circle into an oval. Here it
            keeps a fixed size and a true circle, and only rises into place on scroll. */}
        <div className="horizon__sunbox" aria-hidden="true">
          <motion.span className="horizon__sun" style={{ y: sunY }} />
        </div>
        <svg className="horizon__svg" viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
          {RIDGES.map((r) => (
            <Ridge key={r.fill} {...r} progress={scrollYProgress} reduce={reduce} />
          ))}
        </svg>
      </div>

      <div className="footer__main">
        <div className="container footer__grid">
          <div className="footer__brand">
            <Logo />
            <p className="footer__tag">AI-ready software, data and engineering teams for European businesses. Since 2006.</p>
            <p className="footer__offices">
              <Icon name="pin" size={16} /> India · Netherlands · Finland · Switzerland · USA
            </p>
            <a className="footer__mail" href="mailto:info@heliossolutions.co">
              info@heliossolutions.co <Icon name="arrowUpRight" size={16} />
            </a>
            <div className="footer__news">
              <p className="footer__label">Get new articles by email</p>
              <Newsletter compact dark />
            </div>
          </div>
          {cols.map((c) => (
            <nav key={c.title} className="footer__col" aria-label={c.title}>
              <p className="footer__label">{c.title}</p>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="footer__link">
                      <span data-text={label}>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="container footer__group">
          <span className="footer__label">Helios Group brands</span>
          <ul>
            {brands.map((b) => (
              <li key={b.key}>
                <a href={b.url} target="_blank" rel="noopener noreferrer">
                  {hasBrandLogo(b.key) ? (
                    <BrandLogo brand={b} height={18} onDark />
                  ) : (
                    <>
                      <span className="brand-dot" style={{ background: b.accent }} />
                      {b.name}
                    </>
                  )}
                  <Icon name="arrowUpRight" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="container footer__bottom">
          <p>© {year} Helios Solutions. All rights reserved.</p>
          <ul>
            <li>
              <Link href="/privacy-policy/">Privacy policy</Link>
            </li>
            <li>
              <Link href="/cookie-policy/">Cookie policy</Link>
            </li>
            <li>
              <Link href="/terms-of-use/">Terms of use</Link>
            </li>
            <li>
              <button onClick={() => window.dispatchEvent(new Event("helios:cookie-settings"))}>Cookie settings</button>
            </li>
          </ul>
          <button className="to-top" onClick={() => scrollToTarget(0, 0)} aria-label="Back to top">
            <Icon name="arrowUp" size={18} />
          </button>
        </div>
        <div className="footer__word" aria-hidden="true">
          Helios
        </div>
      </div>
    </footer>
  );
}
