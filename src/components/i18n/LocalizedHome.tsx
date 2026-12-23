import { PageHero } from "@/components/sections/PageHero";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button, ArrowLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { Icon } from "@/components/ui/Icon";
import type { LocalePage } from "@/data/locales";
import { HtmlLang } from "./HtmlLang";

/** Homepage in one of the group's European languages. Deeper pages stay in English. */
export function LocalizedHome({ page }: { page: LocalePage }) {
  return (
    <div lang={page.code}>
      <HtmlLang lang={page.code} />
      <PageHero
        size="lg"
        title={page.h1}
        lead={page.intro}
        actions={
          <div className="btn-row">
            <Button href={page.contactPath} size="lg">
              {page.cta.primary}
            </Button>
            <Button href="/casestudy/" variant="secondary" size="lg">
              {page.cta.secondary}
            </Button>
          </div>
        }
      />

      <AnswerBlock q={page.answer.q} a={page.answer.a} facts={page.answer.facts} />

      <section className="section section--mist">
        <div className="container l10n-split">
          <div>
            <SectionHead title={page.why.title} />
            <p className="lead">{page.why.text}</p>
          </div>
          <div>
            <h2 className="h3">{page.services.title}</h2>
            <ul className="l10n-list">
              {page.services.items.map((s) => (
                <li key={s}>
                  <Icon name="check" size={16} /> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow={page.ai.eyebrow} title={page.ai.title} intro={page.ai.intro} />
          <ul className="l10n-cards">
            {page.ai.items.map((item) => (
              <li key={item.title} className="l10n-card">
                <Icon name="spark" size={20} />
                <h3 className="h4">{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="l10n-more">
            <ArrowLink href="/ai-consulting/">{page.ai.link}</ArrowLink>
          </p>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container l10n-split">
          <SectionHead title={page.faqTitle} />
          <Faq items={page.faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container l10n-regional">
          <div>
            <h2 className="h3">{page.regional.title}</h2>
            <p>{page.regional.text}</p>
          </div>
          <div className="btn-row">
            {page.regional.links.map((l) => (
              <Button key={l.href} href={l.href} variant="secondary" icon="arrowUpRight" external>
                {l.label}
              </Button>
            ))}
          </div>
          <p className="l10n-note">{page.englishNote}</p>
        </div>
      </section>
    </div>
  );
}
