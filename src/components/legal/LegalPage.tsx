import type { ReactNode } from "react";
import { PageHero } from "../sections/PageHero";
import { Toc } from "../sections/ArticleTools";
import { Icon } from "../ui/Icon";

export type LegalSection = { id: string; heading: string; body: ReactNode };

/** Shared legal template: hero, draft notice, sticky contents with scroll-spy, numbered sections. */
export function LegalPage({ title, crumb, meta, sections }: { title: string; crumb: string; meta: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero size="sm" crumbs={[{ label: "Legal" }, { label: crumb }]} eyebrow="Legal" title={title} lead={meta} />
      <section className="section section--tight">
        <div className="container article-grid legal">
          <aside className="article-aside">
            <Toc items={sections.map((s, i) => ({ id: s.id, heading: `${i + 1}. ${s.heading}` }))} />
          </aside>
          <article className="prose">
            <p className="draft-note" role="note">
              <Icon name="shield" size={18} />
              <span>
                <strong>Draft for legal review.</strong> Items marked <span className="tbc">to be confirmed</span> are set in the Helios Group legal baseline before launch.
              </span>
            </p>
            {sections.map((s, i) => (
              <section key={s.id} className="prose__section">
                <h2 id={s.id}>
                  {i + 1}. {s.heading}
                </h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}

export const TBC = ({ children = "to be confirmed" }: { children?: ReactNode }) => <span className="tbc">{children}</span>;
