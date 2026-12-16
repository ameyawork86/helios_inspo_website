import type { ReactNode } from "react";
import { HeroBackdrop } from "./HeroBackdrop";
import { Breadcrumbs, type Crumb } from "../ui/Breadcrumbs";
import { SplitWords, Reveal } from "../motion/Reveal";
import { cn } from "@/lib/utils";

/** Light hero for inner pages: breadcrumbs, eyebrow, split-word H1, lead, actions, optional aside. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  children,
  size = "lg",
  highlight,
  className,
}: {
  crumbs?: Crumb[];
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  children?: ReactNode;
  size?: "lg" | "md" | "sm";
  highlight?: string[];
  className?: string;
}) {
  const hasGradient = className?.split(/\s+/).some((name) =>
    ["hero--case-studies", "hero--industry", "hero--service", "hero--insights", "hero--company", "hero--contact"].includes(name),
  );
  return (
    <section className={cn("hero hero--page", `hero--${size}`, className)}>
      {!hasGradient && <HeroBackdrop variant={size === "sm" ? "compact" : "page"} />}
      <div className={cn("container hero__inner", !!aside && "hero__inner--split")}>
        <div className="hero__copy">
          {crumbs && <Breadcrumbs items={crumbs} />}
          {eyebrow && (
            <Reveal delay={0.05} y={12}>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
          )}
          <SplitWords text={title} className={size === "sm" ? "h1 hero__title" : "h1 hero__title hero__title--lg"} highlight={highlight} />
          {lead && (
            <Reveal delay={0.35} y={16}>
              <div className="lead hero__lead">{lead}</div>
            </Reveal>
          )}
          {actions && (
            <Reveal delay={0.5} y={16}>
              <div className="btn-row">{actions}</div>
            </Reveal>
          )}
          {children}
        </div>
        {aside && (
          <Reveal delay={0.45} y={30} className="hero__aside">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
