import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Photo } from "@/components/ui/Photo";
import { Counter } from "@/components/motion/Counter";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SpotlightGrid } from "@/components/motion/Spotlight";
import { Milestones } from "@/components/sections/Milestones";
import { OfficeList } from "@/components/sections/OfficeList";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { milestones, companyStats } from "@/data/company";
import { brands } from "@/data/registry";
import { BrandLogo, hasBrandLogo } from "@/components/ui/BrandLogo";
import { AnswerBlock } from "@/components/sections/AnswerBlock";
import { pageMetadata, ORG_ID, SITE } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  {
    title: "About us: IT services company since 2006 | Helios Solutions",
    absolute: true,
    description:
      "Helios Solutions was founded by Jigar Shah in Vadodara, India, in 2006. Today 200+ people build software and AI for clients in Europe and North America.",
  },
  "/about-us/",
);

const aboutLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE.url}/about-us/#webpage`,
  url: `${SITE.url}/about-us/`,
  name: "About Helios Solutions",
  about: { "@id": ORG_ID },
  mainEntity: { "@id": ORG_ID },
  inLanguage: "en-GB",
};

const PILLARS = [
  {
    title: "Who founded Helios Solutions?",
    text: "Jigar Shah founded Helios Solutions in Vadodara, India, in 2006 as an IT consulting and outsourcing company. Clients in Switzerland and Germany followed from 2010, and today he leads the group with partners in Switzerland, the Netherlands and the United States.",
  },
  {
    title: "How does Helios Solutions work with clients?",
    text: "As a fixed-scope project, a dedicated team that works only for you, or a mix of both. A named lead owns delivery, engineering runs from Vadodara, and client leads in Switzerland, the Netherlands, the Nordics and the United States work in your time zone.",
  },
  {
    title: "Why do clients stay with Helios Solutions?",
    text: "Senior people lead every project, estimates and trade-offs are stated plainly, and teams stay with a client for years. A named engineer approves every change before it reaches production.",
  },
];

const VALUES = [
  { icon: "users" as const, title: "We hire for excellence", text: "Careful hiring and training; senior people lead every team." },
  { icon: "quote" as const, title: "We speak plainly", text: "Clear estimates, honest trade-offs, no jargon." },
  { icon: "shield" as const, title: "We stay accountable", text: "A named lead owns every project and every change." },
  { icon: "sun" as const, title: "We work positively", text: "One team with our clients, not a vendor at arm's length." },
];

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutLd) }} />
      <PageHero
        className="hero--company"
        crumbs={[{ label: "Company" }, { label: "About us" }]}
        eyebrow="Since 2006"
        title="About Helios Solutions: engineers who explain plainly"
        highlight={["plainly"]}
        lead="Helios Solutions is a software development company founded by Jigar Shah in Vadodara, India, in 2006. It builds software, data platforms and AI for businesses across Europe and North America, as the flagship of the Helios Group."
        actions={
          <>
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/management-team/" variant="secondary" size="lg" icon="users">
              Meet the leadership
            </Button>
          </>
        }
      />

      <div className="story__cover container">
        <Reveal className="story__cover-img">
          <Photo image="team-pairing" alt="Engineers working together at a desk" w={1600} h={700} priority sizes="100vw" />
        </Reveal>
      </div>

      <section className="stats stats--light">
        <div className="container stats__grid">
          {companyStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="stats__item">
              <Counter value={s.value} className="stats__value" />
              <span className="stats__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <AnswerBlock
        q="Who is Helios Solutions?"
        a="Helios Solutions is an IT services and software development company, founded in 2006 in Vadodara, India. Its 200+ people design, build and run custom software, data platforms, IoT and generative AI for companies in Europe and North America, with client teams in Switzerland, Sweden and the Netherlands."
      />

      <section className="section section--tight">
        <Stagger className="container pillars">
          {PILLARS.map((p, i) => (
            <StaggerItem key={p.title} className="pillar">
              <h2 className="h3">{p.title}</h2>
              <p className="lead">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="section section--mist">
        <div className="container split-head">
          <SectionHead
            eyebrow="Our story"
            title="How did Helios Solutions grow?"
            intro="From a small team founded in Vadodara in 2006 to a group of seven brands: first clients in Switzerland and Germany by 2011, 100+ people by 2014, a partnership with Marici in Seattle in 2016, 200+ people and its first products by 2018, and Helios Benelux in 2022."
          />
          <Milestones items={milestones} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="How we work" title="What you can expect from us" />
          <SpotlightGrid className="offer-grid offer-grid--4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="spot offer">
                <span className="offer__icon">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3 className="h4 offer__title">{v.title}</h3>
                <p className="offer__text">{v.text}</p>
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container about-group">
          <SectionHead
            eyebrow="Helios Group"
            title="What companies are in the Helios Group?"
            intro="Helios Solutions (Vadodara, India) leads the group. Its sister brands are SwissHelios (Switzerland), Helios Benelux (Nieuwegein, Netherlands), Nordic Helios (Tampere, Finland) and Marici (Seattle, US), and its products are SOL BI and SolWise. RaDelta is the group's accelerator and investment arm. All of them share the same engineering teams and standards."
            link={{ label: "How our brands fit together", href: "/helios-group/" }}
          />
          <ul className="brand-pills">
            {brands.map((b) => (
              <li key={b.key}>
                <a href={b.url} target="_blank" rel="noopener noreferrer" className="brand-pill" style={{ ["--accent" as string]: b.accent }}>
                  {hasBrandLogo(b.key) ? (
                    <BrandLogo brand={b} height={22} />
                  ) : (
                    <>
                      <span className="brand-pill__dot" />
                      {b.name}
                    </>
                  )}
                  <Icon name="arrowUpRight" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Offices" title="Helios Solutions offices and contacts" />
          <OfficeList />
        </div>
      </section>

      <section className="section band-cta">
        <Reveal className="container band-cta__inner">
          <div>
            <h2 className="h2">Work with us, or work for us</h2>
            <p className="lead">Start a project with a 30-minute call, or see our open roles.</p>
          </div>
          <div className="btn-row">
            <Button href="/connect-with-us/talk-to-experts/" size="lg" magnetic>
              Book a call
            </Button>
            <Button href="/careers/" variant="secondary" size="lg">
              View open roles
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
