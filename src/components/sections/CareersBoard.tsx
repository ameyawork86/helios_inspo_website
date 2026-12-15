"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Icon } from "../ui/Icon";
import { scrollToTarget } from "../layout/SmoothScroll";
import { cn } from "@/lib/utils";

export type Role = { title: string; team: string; location: string; mode: string; summary: string; points: string[] };

/** Open roles with team tabs (sliding indicator) and expandable role details. */
export function CareersBoard({ roles, teams }: { roles: Role[]; teams: string[] }) {
  const [team, setTeam] = useState("All teams");
  const [open, setOpen] = useState<string | null>(null);
  const list = team === "All teams" ? roles : roles.filter((r) => r.team === team);

  const apply = (role: string) => {
    window.dispatchEvent(new CustomEvent("helios:apply", { detail: role }));
    scrollToTarget("#apply");
  };

  return (
    <div className="roles">
      <div className="tabs" role="tablist" aria-label="Filter roles by team">
        {["All teams", ...teams].map((t) => (
          <button key={t} role="tab" aria-selected={team === t} className={cn("tabs__tab", team === t && "is-on")} onClick={() => setTeam(t)}>
            {team === t && <motion.span layoutId="roles-tab" className="tabs__pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{t}</span>
          </button>
        ))}
      </div>

      <ul className="roles__list">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((r) => {
            const isOpen = open === r.title;
            return (
              <motion.li key={r.title} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} className={cn("role", isOpen && "is-open")}>
                <button className="role__head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : r.title)}>
                  <span>
                    <span className="role__title">{r.title}</span>
                    <span className="role__meta">
                      {r.location} · {r.mode}
                    </span>
                  </span>
                  <span className="role__team">{r.team}</span>
                  <span className="role__toggle" aria-hidden="true">
                    <Icon name="plus" size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div className="role__body" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
                      <div className="role__inner">
                        <p>{r.summary}</p>
                        <ul className="ticks">
                          {r.points.map((p) => (
                            <li key={p}>
                              <Icon name="check" size={16} /> {p}
                            </li>
                          ))}
                        </ul>
                        <button className="btn btn--primary btn--sm" onClick={() => apply(r.title)}>
                          <span className="btn__fill" aria-hidden="true" />
                          <span className="btn__label" data-text="Apply for this role">
                            <span>Apply for this role</span>
                          </span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
      {list.length === 0 && (
        <div className="hub__empty">
          <p className="h4">No open roles in this team right now.</p>
          <p className="muted">Send your CV and we will contact you when one opens.</p>
        </div>
      )}
    </div>
  );
}
