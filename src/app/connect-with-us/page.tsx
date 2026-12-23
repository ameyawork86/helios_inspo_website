import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHead } from "@/components/ui/SectionHead";
import { OfficeList } from "@/components/sections/OfficeList";
import { Reveal } from "@/components/motion/Reveal";
import { Button, ArrowLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { brands } from "@/data/registry";
import { BrandLogo, hasBrandLogo } from "@/components/ui/BrandLogo";
import { SITE } from "@/lib/utils";
import { contactAlternates } from "@/data/locales";

export const metadata: Metadata = pageMetadata(
  {
    title: "Contact us: offices in India and Europe",
    description:
      "Contact Helios Solutions in Vadodara, Switzerland, the Netherlands or the Nordics. One form for projects, proposals, partnerships and jobs. Reply in one working day.",
  },
  "/connect-with-us/",
);
metadata.alternates = { canonical: "/connect-with-us/", languages: contactAlternates };

export default function ContactPage() {
  return (
    <>
      <PageHero
        className="hero--contact"
        size="sm"
        crumbs={[{ label: "Contact" }]}
        eyebrow="Contact"
        title="How can we help?"
        lead="One form for every Helios Solutions request. Pick what it is about and we route it to the right person in Vadodara, Switzerland, the Netherlands or the Nordics. We reply within one working day."
      />
      <section className="section section--tight contact">
        <div className="container contact__grid">
          <Reveal className="contact__form">
            <Suspense fallback={<div className="form-card form-card--skeleton" aria-hidden="true" />}>
              <ContactForm />
            </Suspense>
          </Reveal>
          <aside className="contact__side">
            <Reveal delay={0.1} className="side-card side-card--navy on-dark">
              <Icon name="calendar" size={24} />
              <p className="h4">Prefer to talk?</p>
              <p>Book 30 minutes with a senior engineer.</p>
              <Button href="/connect-with-us/talk-to-experts/" variant="light" size="sm">
                Book a call
              </Button>
            </Reveal>
            <Reveal delay={0.15} className="side-card">
              <p className="h4">Email us</p>
              <dl className="side-card__list">
                <div>
                  <dt>Projects and questions</dt>
                  <dd>
                    <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>Jobs</dt>
                  <dd>
                    <a href={`mailto:${SITE.jobsEmail}`}>{SITE.jobsEmail}</a>
                  </dd>
                </div>
              </dl>
            </Reveal>
            <Reveal delay={0.2} className="side-card">
              <p className="h4">Looking for a sister brand?</p>
              <ul className="side-card__brands">
                {brands.map((b) => (
                  <li key={b.key}>
                    <a href={b.url} target="_blank" rel="noopener noreferrer">
                      {!hasBrandLogo(b.key) && <span className="brand-pill__dot" style={{ background: b.accent }} />}
                      <span>
                        {hasBrandLogo(b.key) ? <BrandLogo brand={b} height={18} /> : <strong>{b.name}</strong>}
                        <span className="muted">{b.contactNote}</span>
                      </span>
                      <Icon name="arrowUpRight" size={14} />
                    </a>
                  </li>
                ))}
              </ul>
              <ArrowLink href="/helios-group/">How our brands fit together</ArrowLink>
            </Reveal>
          </aside>
        </div>
      </section>
      <section className="section section--mist">
        <div className="container">
          <SectionHead eyebrow="Offices" title="Helios Solutions offices and phone numbers" />
          <OfficeList />
        </div>
      </section>
    </>
  );
}
