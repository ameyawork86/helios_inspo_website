"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { HeroBackdrop } from "./HeroBackdrop";
import { Icon, type IconName } from "../ui/Icon";

const LINKS: { href: string; title: string; text: string; icon: IconName }[] = [
  { href: "/services/", title: "Services", text: "AI, data, engineering and teams", icon: "layers" },
  { href: "/casestudy/", title: "Case studies", text: "Work we have delivered", icon: "chart" },
  { href: "/blog/", title: "Insights", text: "21 topic hubs", icon: "file" },
  { href: "/connect-with-us/", title: "Contact", text: "One form for every request", icon: "mail" },
];

export function ErrorPage({ code, title, text }: { code: string; title: string; text: string }) {
  return (
    <section className="hero hero--page hero--error">
      <HeroBackdrop variant="page" />
      <div className="container hero__inner error">
        <motion.p className="error__code" initial={{ opacity: 0, scale: 0.9, filter: "blur(12px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} aria-hidden="true">
          {code}
        </motion.p>
        <motion.h1 className="h1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}>
          {title}
        </motion.h1>
        <motion.p className="lead error__lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
          {text}
        </motion.p>
        <motion.button
          type="button"
          className="error__search"
          onClick={() => window.dispatchEvent(new Event("helios:search"))}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Icon name="search" size={20} />
          <span>Search services, case studies and articles</span>
          <kbd>/</kbd>
        </motion.button>
        <motion.ul className="error__links" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.5 } } }}>
          {LINKS.map((l) => (
            <motion.li key={l.href} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
              <Link href={l.href} className="error__link">
                <Icon name={l.icon} size={20} />
                <span>
                  <strong>{l.title}</strong>
                  <span>{l.text}</span>
                </span>
                <Icon name="arrowRight" size={16} />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
