"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Linear-style spotlight: one listener on the grid sets --mx/--my on every `.spot`
 * child, so a soft glow and border highlight follow the pointer across cards.
 */
export function SpotlightGrid({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const cards = e.currentTarget.querySelectorAll<HTMLElement>(".spot");
    cards.forEach((c) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  };
  return (
    <div className={cn("spot-grid", className)} onPointerMove={onMove}>
      {children}
    </div>
  );
}
