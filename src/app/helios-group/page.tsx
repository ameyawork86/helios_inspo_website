import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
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
import { BrandLogo, hasBrandLogo } from "@/components/ui/BrandLogo";

export const metadata: Metadata = pageMetadata(
  {
    title: "Helios Group: seven brands, one team",
    description:
      "The Helios Group: Helios Solutions in India, SwissHelios, Helios Benelux, Nordic Helios, Marici, SOL BI and SolWise. See how they fit and which brand suits you.",
  },
  "/helios-group/",
);

const STATS = [
  { value: "2006", label: "Helios Solutions founded in Vadodara, India" },
  { value: "7", label: "brands, one design system and legal baseline" },
  { value: "200+", label: "people across the group" },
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
        className="hero--company"
        crumbs={[{ label: "Company", href: "/about-us/" }, { label: "Helios Group" }]}
        eyebrow="Helios Group"
        title="Helios Group: seven brands, one engineering backbone"
        highlight={["backbone"]}
        lead="Helios Solutions, founded in Vadodara, India, in 2006, is the group's flagship. Each sister brand serves a different buyer. Behind them sit shared engineering teams, one case-study library and one set of standards."
        actions={
          <>
            <Button href="#brands" size="lg" icon="arrowDown">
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

      <AnswerBlock
        q="What is the Helios Group?"
        a="The Helios Group is a family of seven technology brands led by Helios Solutions, a software company founded in Vadodara, India, in 2006. SwissHelios serves Swiss SMEs from Épalinges, Helios Benelux the Netherlands, Belgium and Luxembourg from Nieuwegein, Nordic Helios the Nordics from Tampere, Finland, and Marici US and Canadian buyers from Seattle. SOL BI and SolWise are the group's AI products, and RaDelta is its accelerator and investment arm."
      />

      <section className="section" id="brands">
        <div className="container">
          <SectionHead eyebrow="How it fits together" title="How do the Helios Group brands fit together?" />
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
            {[0, 1, 2].map((i) => (
              <span key={i} />
            ))}
          </div>
          <SpotlightGrid className="brand-grid brand-grid--light">
            {brands.map((b, i) => (
              <Reveal key={b.key} delay={i * 0.07}>
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="spot brand-card" style={{ ["--accent" as string]: b.accent }}>
                  <span className="brand-card__role">
                    {b.role} · {b.domain}
                  </span>
                  <span className="brand-card__name">{hasBrandLogo(b.key) ? <BrandLogo brand={b} height={30} /> : b.name}</span>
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
          <SectionHead eyebrow="Milestones" title="How did the Helios Group grow?" intro="From one engineering company founded in Vadodara in 2006 to a group of seven brands serving Europe and North America." />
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
