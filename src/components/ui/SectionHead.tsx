import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";
import { ArrowLink } from "./Button";
import { cn } from "@/lib/utils";

export function SectionHead({
  eyebrow,
  title,
  intro,
  link,
  center,
  light,
  className,
  as = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  link?: { label: string; href: string };
  center?: boolean;
  light?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  const H = as;
  return (
    <Reveal className={cn("shead", center && "shead--center", link && "shead--link", className)}>
      <div className="shead__main">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <H className="h2 shead__title">{title}</H>
        {intro && <p className={cn("lead shead__intro", light && "lead--light")}>{intro}</p>}
      </div>
      {link && <ArrowLink href={link.href} light={light}>{link.label}</ArrowLink>}
    </Reveal>
  );
}
