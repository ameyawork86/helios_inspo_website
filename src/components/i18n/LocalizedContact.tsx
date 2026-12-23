import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { LocalePage } from "@/data/locales";
import { HtmlLang } from "./HtmlLang";

/** Contact page in one of the group's European languages: direct contacts plus the English form. */
export function LocalizedContact({ page }: { page: LocalePage }) {
  const c = page.contact;
  return (
    <div lang={page.code}>
      <HtmlLang lang={page.code} />
      <PageHero size="md" title={c.h1} lead={c.lead} />
      <section className="section">
        <div className="container l10n-split">
          <div>
            <h2 className="h3">{c.contactsTitle}</h2>
            <ul className="l10n-contacts">
              {c.contacts.map((office) => (
                <li key={office.label} className="l10n-card">
                  <h3 className="h4">{office.label}</h3>
                  <address>
                    {office.lines.map((line) => (
                      <span key={line}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </address>
                  {office.phone && (
                    <a href={`tel:${office.phone.replace(/\s/g, "")}`}>
                      <Icon name="phone" size={16} /> {office.phone}
                    </a>
                  )}
                  {office.email && (
                    <a href={`mailto:${office.email}`}>
                      <Icon name="mail" size={16} /> {office.email}
                    </a>
                  )}
                  {office.site && (
                    <a href={office.site.href}>
                      <Icon name="globe" size={16} /> {office.site.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="l10n-card l10n-card--navy">
            <h2 className="h3">{c.formTitle}</h2>
            <p>{c.formText}</p>
            <Button href="/connect-with-us/" size="lg">
              {c.formButton}
            </Button>
            <p>
              <a href={`/${page.code}/`}>{c.homeLabel}</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
