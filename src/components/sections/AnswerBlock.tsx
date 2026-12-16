import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";
import { cn } from "@/lib/utils";

/**
 * Direct-answer block for search and AI answers (AEO/GEO): a question H2 and a
 * self-contained 40-60 word answer in plain HTML, high on the page. Optional facts
 * render as a definition list so each one can be lifted on its own.
 */
export function AnswerBlock({
  q,
  a,
  facts,
  children,
  tone = "plain",
  className,
}: {
  q: string;
  a: ReactNode;
  facts?: { label: string; value: ReactNode }[];
  children?: ReactNode;
  tone?: "plain" | "mist";
  className?: string;
}) {
  return (
    <section className={cn("answer", tone === "mist" && "section--mist", className)}>
      <Reveal className="container answer__inner">
        <h2 className="h3 answer__q">{q}</h2>
        <div className="answer__body">
          <p className="answer__a">{a}</p>
          {facts && facts.length > 0 && (
            <dl className="answer__facts">
              {facts.map((f) => (
                <div key={f.label} className="answer__fact">
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {children}
        </div>
      </Reveal>
    </section>
  );
}
