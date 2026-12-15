import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";
import { Milestones } from "@/components/sections/Milestones";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BrandMark } from "@/components/layout/Logo";
import { brands } from "@/data/registry";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Helios Group: one group, five brands",
  description: "How Helios Solutions, Marici, Nordic Helios, Helios Benelux and SOL BI fit together, and which brand is the right front door for you.",
  alternates: { canonical: "/helios-group/" },
};

const STATS = [
  { value: "2006", label: "Helios Solutions founded in Vadodara, India" },
  { value: "5", label: "brands, one design system and legal baseline" },
  { value: "200+", label: "people across the group" },
];

const DOORS = [
  ["A European business", "Software, data or AI services", "Helios Solutions (this site)", "/connect-with-us/"],
  ["A Nordic company", "A dedicated team led from the Nordics", "Nordic Helios", "https://nordichelios.com"],
  ["A Dutch company", "A hybrid team with a local lead", "Helios Benelux", "https://heliosbenelux.nl"],
  ["A US or global product company", "Remote-first engineering or a product studio", "Marici", "https://marici.io"],
  ["A business or data leader", "Answers from your data, without a BI team", "SOL BI", "https://solbi.ai"],
];

const BACKBONE = [
  { icon: "users" as const, title: "Engineering teams", text: "Delivery teams in India work across the brands." },
  { icon: "layers" as const, title: "One case-study library", text: "Each story lives once on heliossolutions.co; brands reference it." },
  { icon: "shield" as const, title: "One legal baseline", text: "Group privacy, cookie and terms baseline with a short addendum per brand." },
  { icon: "spark" as const, title: "One design system", text: "Shared components and type; each brand keeps its logo and accent." },
];

const GROUP_MILESTONES = [
  { year: "2006", text: "Helios Solutions founded in Vadodara, India." },
  { year: "2016", text: "Partnership with Marici in Seattle." },
  { year: "2018", text: "Products launched; 200+ people." },
  { year: "2022", text: "Helios Benelux set up as a joint venture." },
  { year: "Today", text: "Nordic Helios and SOL BI join the group." },
];

export default function GroupPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Helios Group" }]}
        eyebrow="Helios Group"
        title="One group, five brands, one engineering backbone"
        highlight={["backbone"]}
        lead="Helios Solutions is the group's flagship. Each sister brand serves a different buyer. Behind them sit shared engineering teams, one case-study library and one set of standards."
        actions={
          <>
            <Button href="#front-door" size="lg" icon="arrowDown">
              Find the right brand
            </Button>
            <Button href="/connect-with-us/talk-to-experts/" variant="secondary" size="lg">
              Book a call
            </Button>
          </>
        }
      />
      <section className="statbar">
        <div className="container statbar__grid">
          {STATS.map((s) => (
            <div key={s.label} className="statbar__item">
              <Counter value={s.value} className="statbar__value" />
              <span className="statbar__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How it fits together" title="A branded house" />
          <Reveal className="masterbrand">
            <span className="masterbrand__mark">
              <BrandMark size={56} />
            </span>
            <span>
              <span className="brand-card__role">Masterbrand · heliossolutions.co</span>
              <span className="masterbrand__name">Helios Solutions</span>
              <span className="muted">Global services, the canonical case-study library, insights and careers.</span>
            </span>
          </Reveal>
          <div className="masterbrand__links" aria-hidden="true">
            {brands.map((b) => (
              <span key={b.key} />
            ))}
          </div>
          <SpotlightGrid className="brand-grid brand-grid--light">
            {brands.map((b, i) => (
              <Reveal key={b.key} delay={i * 0.07}>
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="spot brand-card" style={{ ["--accent" as string]: b.accent }}>
                  <span className="brand-card__role">
                    {b.role} · {b.domain}
                  </span>
                  <span className="brand-card__name">{b.name}</span>
                  <span className="brand-card__text">{b.text}</span>
                  <span className="brand-card__url">
                    Visit {b.domain} <Icon name="arrowUpRight" size={14} />
                  </span>
                </a>
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="section section--mist" id="front-door">
        <div className="container">
          <SectionHead eyebrow="Which brand fits you" title="Find the right front door" />
          <Reveal className="moves">
            <table className="moves__table doors">
              <thead>
                <tr>
                  <th scope="col">If you are…</th>
                  <th scope="col">You need…</th>
                  <th scope="col">Go to</th>
                </tr>
              </thead>
              <tbody>
                {DOORS.map(([who, need, go, href]) => (
                  <tr key={who}>
                    <td data-label="If you are…">{who}</td>
                    <td data-label="You need…">{need}</td>
                    <td data-label="Go to">
                      {href.startsWith("http") ? (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="doors__go">
                          {go} <Icon name="arrowUpRight" size={14} />
                        </a>
                      ) : (
                        <Link href={href} className="doors__go">
                          {go} <Icon name="arrowRight" size={14} />
                        </Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="section section--sage">
        <div className="container">
          <SectionHead eyebrow="What the brands share" title="One backbone behind every brand" />
          <Stagger className="backbone">
            {BACKBONE.map((b) => (
              <StaggerItem key={b.title} className="backbone__item">
                <span className="backbone__icon">
                  <Icon name={b.icon} size={22} />
                </span>
                <h3 className="h4">{b.title}</h3>
                <p>{b.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container split-head">
          <SectionHead eyebrow="Milestones" title="How the group grew" intro="From one engineering company in Vadodara to a group of five brands serving Europe and North America." />
          <Milestones items={GROUP_MILESTONES} />
        </div>
      </section>

      <section className="section band-cta">
        <Reveal className="container band-cta__inner">
          <div>
            <h2 className="h2">Not sure which brand fits?</h2>
            <p className="lead">Tell us what you need. We route you to the right team, and we say so if another brand fits better.</p>
          </div>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/connect-with-us/" variant="secondary" size="lg" icon="mail">
              Contact us
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
