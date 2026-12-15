import Link from "next/link";
import type { Section } from "@/data/types";
import { SectionHead } from "../ui/SectionHead";
import { SpotlightGrid } from "../motion/Spotlight";
import { Stagger, StaggerItem, Reveal } from "../motion/Reveal";
import { ProcessStepper } from "./ProcessStepper";
import { Icon } from "../ui/Icon";
import { ArrowLink } from "../ui/Button";
import { cn } from "@/lib/utils";

const OFFER_ICONS = ["spark", "layers", "cpu", "chart", "shield", "cloud", "code", "users"] as const;

export function SectionRenderer({ section, index }: { section: Section; index: number }) {
  const alt = index % 2 === 1;
  switch (section.type) {
    case "offers":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
            <SpotlightGrid className="offer-grid">
              {section.items.map((it, i) => (
                <Reveal key={it.title} delay={(i % 3) * 0.08} className="spot offer">
                  <span className="offer__icon">
                    <Icon name={OFFER_ICONS[i % OFFER_ICONS.length]} size={22} />
                  </span>
                  <h3 className="h4 offer__title">{it.title}</h3>
                  <p className="offer__text">{it.text}</p>
                  {it.link && (
                    <Link href={it.link.href} className="offer__link">
                      {it.link.label} <Icon name="arrowRight" size={14} />
                    </Link>
                  )}
                </Reveal>
              ))}
            </SpotlightGrid>
          </div>
        </section>
      );

    case "segments":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
            <Stagger className="segments">
              {section.items.map((it) => (
                <StaggerItem key={it.title} className="segment">
                  <h3 className="h4">{it.title}</h3>
                  <ul>
                    {it.points.map((p) => (
                      <li key={p}>
                        <Icon name="check" size={16} /> {p}
                      </li>
                    ))}
                  </ul>
                  {it.link && <ArrowLink href={it.link.href}>{it.link.label}</ArrowLink>}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      );

    case "checklist":
      return (
        <section className="section checklist-band">
          <div className="checklist-band__glow" aria-hidden="true" />
          <div className="container checklist-band__grid">
            <Reveal>
              <span className="eyebrow">{section.eyebrow}</span>
              <h2 className="h2">{section.title}</h2>
              <p className="lead">{section.text}</p>
              {section.link && (
                <ArrowLink href={section.link.href}>
                  {section.link.label}
                </ArrowLink>
              )}
            </Reveal>
            <Stagger as="ul" className="checklist">
              {section.points.map((p) => (
                <StaggerItem as="li" key={p}>
                  <span className="checklist__tick">
                    <Icon name="check" size={16} />
                  </span>
                  {p}
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      );

    case "process":
      return <ProcessStepper eyebrow={section.eyebrow} title={section.title} intro={section.intro} steps={section.steps} />;

    case "tech":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} />
            <div className="tech">
              {section.groups.map((g, gi) => (
                <Reveal key={g.label} className="tech__row" delay={gi * 0.05}>
                  <p className="tech__label">{g.label}</p>
                  <ul className="chips">
                    {g.items.map((t) => (
                      <li key={t} className="chip chip--tech">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );

    case "results":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
            <Stagger className="results">
              {section.items.map((it, i) => (
                <StaggerItem key={it.title} className="result">
                  <span className="result__value">{it.value ?? String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h4">{it.title}</h3>
                  <p>{it.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      );

    case "models":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
            <SpotlightGrid className="models">
              {section.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.06} className="spot model">
                  <span className="model__num">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{it.title}</h3>
                  <p>{it.text}</p>
                  {it.bestFor && (
                    <p className="model__best">
                      <strong>Best for:</strong> {it.bestFor}
                    </p>
                  )}
                </Reveal>
              ))}
            </SpotlightGrid>
          </div>
        </section>
      );

    case "table":
      return (
        <section className={cn("section", alt && "section--mist")}>
          <div className="container">
            <SectionHead eyebrow={section.eyebrow} title={section.title} intro={section.intro} />
            <Reveal className="moves" >
              <table className="moves__table">
                <thead>
                  <tr>
                    {section.columns.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.rows.map((r) => (
                    <tr key={r[0]}>
                      {r.map((cell, ci) => (
                        <td key={ci} data-label={section.columns[ci]}>
                          {ci === 1 ? (
                            <span className="moves__to">
                              <Icon name="arrowRight" size={14} /> {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </div>
        </section>
      );
  }
}
